"use client";

import { useEffect, useRef } from "react";
import { type Kind, makeSprites, pickKind, rng, SPRITE } from "@/lib/petals";
import { getScreen } from "@/lib/screen";

// A large glass-only hourglass (no frame, no base) filled with small petals. Coordinates are in image units (400 x 700).
//
// The whole hourglass counts as 100%; the petals fill 50% of it, 25% in each glass (each glass half full).
// This stays the same all the way to the wedding day, and the petals never stop moving:
//  - every second one petal is released and floats down through the neck;
//  - at the same time a new petal comes in from the top of the section, above the glass, and falls into the top pile;
//  - when a petal lands on the bottom pile, an extra petal leaves through the bottom of the glass and falls on
//    toward the bottom of the section, fading out.
// Petals fall the way the Welcome petals do: slowly, drifting a little sideways, turning steadily.
// Inside the glass they always stay between its walls; above and below it they float freely.
export const GLASS_W = 400;
export const GLASS_H = 700;
const TOP_BULB =
  "M14 14C14 7 20 4 28 4H372C380 4 386 7 386 14C386 190 244 290 222 346H178C156 290 14 190 14 14Z";
const BOTTOM_BULB =
  "M178 354H222C244 410 386 510 386 686C386 693 380 696 372 696H28C20 696 14 693 14 686C14 510 156 410 178 354Z";
const NECK_Y = 350;
const FLOOR_Y = 694;
const MID_X = GLASS_W / 2;
const HALF = 0.5;
const MARGIN = 9;
const ROW = 4;

type Slot = {
  x: number;
  y: number;
  kind: Kind;
  rot: number;
  s: number;
  phase: number;
};
type Flyer = {
  /** where across the glass it floats: -1 is the left wall, 0 the middle, 1 the right wall */
  u: number;
  x: number;
  y: number;
  vy: number;
  age: number;
  phase: number;
  freq: number;
  amp: number;
  rot: number;
  vr: number;
  kind: Kind;
  alpha: number;
  mode: "fall" | "enter" | "exit";
};

/** Resting spots for the pile, in rows from the bottom up, shuffled inside each row. */
function makeSlots(
  path: Path2D,
  probe: CanvasRenderingContext2D,
  yTop: number,
  yBase: number,
  r: () => number,
) {
  const slots: Slot[] = [];
  const step = 19;
  const rowH = step * 0.86;
  const inside = (x: number, y: number) =>
    probe.isPointInPath(path, x, y) &&
    probe.isPointInPath(path, x - 9, y) &&
    probe.isPointInPath(path, x + 9, y) &&
    probe.isPointInPath(path, x, y - 9);
  for (let row = 0, y = yBase; y >= yTop; row++, y -= rowH) {
    const line: Slot[] = [];
    for (let x = 20 + (row % 2 ? step / 2 : 0); x <= 380; x += step) {
      const sx = x + (r() - 0.5) * 8;
      const sy = y + (r() - 0.5) * 6;
      if (inside(sx, sy))
        line.push({
          x: sx,
          y: sy,
          kind: pickKind(r),
          rot: r() * Math.PI * 2,
          s: 0.95 + r() * 0.25,
          phase: r() * Math.PI * 2,
        });
    }
    for (let i = line.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [line[i], line[j]] = [line[j], line[i]];
    }
    slots.push(...line);
  }
  return slots;
}

/** Height of the pile near x: the highest of the visible petals there. */
function surface(
  slots: Slot[],
  count: number,
  x: number,
  spread: number,
  empty: number,
) {
  let y = empty;
  for (let i = 0; i < count; i++) {
    const s = slots[i];
    if (Math.abs(s.x - x) < spread && s.y - 7 < y) y = s.y - 7;
  }
  return y;
}

/** The inside width of the glass at every height, so a petal can never float out through the glass. */
function makeBounds(paths: Path2D[], probe: CanvasRenderingContext2D) {
  const rows = Math.ceil(GLASS_H / ROW) + 1;
  const lo = new Float32Array(rows);
  const hi = new Float32Array(rows);
  for (let i = 0; i < rows; i++) {
    const y = i * ROW;
    let a = -1;
    let b = -1;
    for (let x = 0; x <= GLASS_W; x += ROW) {
      if (paths.some((p) => probe.isPointInPath(p, x, y))) {
        if (a < 0) a = x;
        b = x;
      }
    }
    if (a < 0) {
      a = MID_X - 22; // the gap right at the neck
      b = MID_X + 22;
    }
    lo[i] = a;
    hi[i] = b;
  }
  // above and below the glass the opening is as wide as the glass is at its top and bottom
  return (y: number) => {
    const c = Math.min(GLASS_H - 14, Math.max(12, y));
    const i = Math.min(rows - 1, Math.max(0, Math.round(c / ROW)));
    return (hi[i] - lo[i]) / 2;
  };
}

export function Hourglass({
  done,
  children,
}: {
  done: boolean;
  children?: React.ReactNode;
}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fly = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const fel = fly.current;
    const box = host.current;
    const g = el?.getContext("2d");
    const fg = fel?.getContext("2d");
    if (!el || !fel || !box || !g || !fg) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const pxu = (box.clientWidth || 200) / GLASS_W;
    const scale = pxu * dpr;
    el.width = Math.round(GLASS_W * scale);
    el.height = Math.round(GLASS_H * scale);
    g.setTransform(scale, 0, 0, scale, 0, 0);

    // The petals also travel outside the glass, above it and below it, so they get their own canvas
    // that reaches from the top of the Countdown section to its bottom.
    const section = box.closest(".countdown");
    let above = 0;
    let below = 0;
    const fit = () => {
      const b = box.getBoundingClientRect();
      const sec = section?.getBoundingClientRect();
      above = sec ? Math.min(700, Math.max(0, (b.top - sec.top) / pxu)) : 0;
      below = sec
        ? Math.min(240, Math.max(40, (sec.bottom - b.bottom) / pxu))
        : 40;
      fel.width = Math.round(GLASS_W * scale);
      fel.height = Math.round((above + GLASS_H + below) * scale);
      fel.style.top = `${-above * pxu}px`;
      fel.style.height = `${(above + GLASS_H + below) * pxu}px`;
      fg.setTransform(scale, 0, 0, scale, 0, above * scale);
    };
    fit();

    const topPath = new Path2D(TOP_BULB);
    const botPath = new Path2D(BOTTOM_BULB);
    const probe = document.createElement("canvas").getContext("2d");
    if (!probe) return;
    const r = rng(7);
    const topSlots = makeSlots(topPath, probe, 16, NECK_Y - 14, r);
    const botSlots = makeSlots(botPath, probe, 372, FLOOR_Y - 12, r);
    const halfWidth = makeBounds([topPath, botPath], probe);
    const sprites = makeSprites(scale);
    const nTop = Math.round(HALF * topSlots.length);
    const nBot = Math.round(HALF * botSlots.length);

    // Draw both piles with a slow, gentle float inside the glass.
    const put = (c: CanvasRenderingContext2D, s: Slot, t: number) => {
      const dx = Math.sin(t * 0.55 + s.phase) * 2.2;
      const dy = Math.cos(t * 0.45 + s.phase * 1.3) * 1.6;
      const drot = Math.sin(t * 0.35 + s.phase) * 0.1;
      c.save();
      c.translate(s.x + dx, s.y + dy);
      c.rotate(s.rot + drot);
      c.scale(s.s, s.s);
      c.drawImage(sprites[s.kind], -SPRITE / 2, -SPRITE / 2, SPRITE, SPRITE);
      c.restore();
    };
    const drawPiles = (t: number) => {
      g.clearRect(0, 0, GLASS_W, GLASS_H);
      g.save();
      g.clip(topPath);
      for (let i = nTop - 1; i >= 0; i--) put(g, topSlots[i], t);
      g.restore();
      g.save();
      g.clip(botPath);
      for (let i = nBot - 1; i >= 0; i--) put(g, botSlots[i], t);
      g.restore();
    };
    drawPiles(0);

    const flyers: Flyer[] = [];
    const fr = rng(99);
    const make = (
      mode: Flyer["mode"],
      u: number,
      y: number,
      vy: number,
      amp: number,
    ): Flyer => ({
      u,
      x: MID_X,
      y,
      vy,
      age: 0,
      phase: fr() * 6.28,
      freq: 0.3 + fr() * 0.15,
      amp,
      rot: fr() * 6.28,
      vr: (fr() < 0.5 ? -1 : 1) * (0.3 + fr() * 0.3),
      kind: pickKind(fr),
      alpha: mode === "enter" ? 0 : 1,
      mode,
    });
    // keeps a petal between the glass walls: its sway shrinks to whatever room the glass leaves at that height
    const place = (f: Flyer) => {
      const hw = Math.max(4, halfWidth(f.y) - MARGIN);
      const room = Math.max(0, (1 - Math.abs(f.u)) * hw);
      const sway = Math.sin(f.phase + f.age * f.freq);
      f.x = MID_X + f.u * hw + sway * Math.min(f.amp, room);
    };
    const draw = (f: Flyer) => {
      fg.save();
      fg.globalAlpha = Math.max(0, Math.min(1, f.alpha));
      fg.translate(f.x, f.y);
      fg.rotate(f.rot);
      fg.scale(1, 1);
      fg.drawImage(sprites[f.kind], -SPRITE / 2, -SPRITE / 2, SPRITE, SPRITE);
      fg.restore();
    };
    const release = () => {
      // one petal leaves the top pile and floats down through the neck
      flyers.push(
        make("fall", (fr() - 0.5) * 0.7, NECK_Y - 22, 58 + fr() * 16, 16),
      );
      // and a new one comes in from the top of the section, above the glass
      flyers.push(
        make("enter", (fr() - 0.5) * 1.7, -above + 4, 58 + fr() * 16, 26),
      );
    };
    const leave = () => {
      // a petal landed on the bottom pile: an extra one leaves through the bottom of the glass
      flyers.push(
        make("exit", (fr() - 0.5) * 1.8, FLOOR_Y - 14, 58 + fr() * 14, 18),
      );
    };

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    let last = 0;
    let lastSec = Math.floor(Date.now() / 1000);
    const clearFly = () =>
      fg.clearRect(0, -above, GLASS_W, above + GLASS_H + below);
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const sec = Math.floor(Date.now() / 1000);
      if (sec !== lastSec) {
        lastSec = sec;
        if (!done) release();
      }
      clearFly();
      drawPiles(now * 0.001);
      for (let i = flyers.length - 1; i >= 0; i--) {
        const f = flyers[i];
        f.age += dt;
        f.rot += f.vr * dt;
        if (f.mode === "exit") {
          f.y += f.vy * dt;
          place(f);
          // visible while it is in the glass, then fading as it falls toward the bottom of the section
          f.alpha = f.y < FLOOR_Y ? 1 : 1 - (f.y - FLOOR_Y) / (below * 0.95);
          if (f.alpha <= 0 || f.y > GLASS_H + below) {
            flyers.splice(i, 1);
            continue;
          }
        } else {
          f.y += f.vy * Math.min(1, f.age / 1.2) * dt;
          place(f);
          // coming in from the top of the section: fades in over its first stretch of the fall
          if (f.mode === "enter") f.alpha = Math.min(1, (f.y + above) / 70);
          const land =
            f.mode === "enter"
              ? surface(topSlots, nTop, f.x, 24, NECK_Y - 14)
              : f.y > NECK_Y + 22
                ? surface(botSlots, nBot, f.x, 24, FLOOR_Y - 8)
                : Number.POSITIVE_INFINITY;
          if (f.y >= land) {
            if (f.mode === "fall") leave();
            flyers.splice(i, 1);
            continue;
          }
        }
        draw(f);
      }
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (visible && !still && !document.hidden)
        raf = requestAnimationFrame(frame);
      else clearFly();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        run();
      },
      { root: getScreen() },
    );
    io.observe(box);
    const ro = new ResizeObserver(fit);
    if (section) ro.observe(section);
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [done]);

  return (
    <div className="c-stage">
      <div ref={host} className="c-glass" aria-hidden="true">
        <svg className="c-glass-svg" viewBox={`0 0 ${GLASS_W} ${GLASS_H}`}>
          <defs>
            <linearGradient id="c-glassfill" x1="0" x2="1">
              <stop offset="0" stopColor="#cfe3ee" stopOpacity=".55" />
              <stop offset=".3" stopColor="#ffffff" stopOpacity=".25" />
              <stop offset=".7" stopColor="#ffffff" stopOpacity=".12" />
              <stop offset="1" stopColor="#b9d2e0" stopOpacity=".5" />
            </linearGradient>
          </defs>
          <path d={TOP_BULB} fill="url(#c-glassfill)" />
          <path d={BOTTOM_BULB} fill="url(#c-glassfill)" />
        </svg>
        <canvas ref={canvas} className="c-sand" />
        <svg className="c-glass-svg" viewBox={`0 0 ${GLASS_W} ${GLASS_H}`}>
          {/* only the curved sides are outlined: no line on top, bottom or at the neck */}
          <g className="c-bulb">
            <path d="M14 14C14 190 156 290 178 346" />
            <path d="M386 14C386 190 244 290 222 346" />
            <path d="M178 354C156 410 14 510 14 686" />
            <path d="M222 354C244 410 386 510 386 686" />
          </g>
          <g className="c-glints">
            <path d="M44 40C46 150 100 232 164 296" />
            <path d="M358 52C356 130 306 200 268 252" />
            <path d="M46 560C50 610 82 650 120 668" />
            <path d="M350 590C348 626 322 652 296 666" />
          </g>
        </svg>
      </div>
      {/* the falling petals, on a canvas that reaches above and below the glass */}
      <canvas ref={fly} className="c-fly" aria-hidden="true" />
      {children}
    </div>
  );
}
