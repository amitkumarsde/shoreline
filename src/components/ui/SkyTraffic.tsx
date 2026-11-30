"use client";

import { useEffect, useRef } from "react";
import { getScreen } from "@/lib/screen";

// The birds and boats of the shared background. The rules:
//  - Two flocks of gulls, one of 2 and one of 3. The flock of 3 is the larger; the birds inside a flock differ in size.
//  - Four boats, four different sizes.
//  - A flock and a boat travel together as a pair and cross the whole screen without turning. When a pair reaches the
//    middle, the next pair (the other flock, and a boat) enters from the opposite side.
//  - So there are never more than two flocks and two boats on screen, and always at least one pair: the next pair
//    arrives before the last one has left, so the background is never empty.
//  - No fixed order: which boat, how fast, how high, and the first side are all random each time.
// Nothing runs while the section is off screen or the tab is hidden; coming back, a pair is already part way across.
type Way = "ltr" | "rtl";
type Flock = { id: string; birds: { w: number; x: number; y: number }[] };

const FLOCKS: Flock[] = [
  {
    id: "two",
    birds: [
      { w: 2.5, x: 0, y: 0.2 },
      { w: 2, x: 1.9, y: 1.1 },
    ],
  },
  {
    id: "three",
    birds: [
      { w: 1.5, x: 0, y: 0 },
      { w: 1, x: 3.1, y: 1.3 },
      { w: 1.5, x: 5.3, y: 0.2 },
    ],
  },
];
const BOATS = [
  { id: "b1", size: 3 },
  { id: "b2", size: 2.5 },
  { id: "b3", size: 2 },
  { id: "b4", size: 1.5 },
];
const MAX_PAIRS = 2;
const OFF = 20; // how far past each edge a pair starts and ends, in cqw

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const opposite = (w: Way): Way => (w === "ltr" ? "rtl" : "ltr");

export function SkyTraffic() {
  const root = useRef<HTMLDivElement>(null);
  const flockEls = useRef<(HTMLDivElement | null)[]>([]);
  const boatEls = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const host = root.current;
    if (!host || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false;
    let running = false;
    let pairs = 0;
    const timers: number[] = [];
    const flockBusy = new Set<number>();
    const boatBusy = new Set<number>();

    const stopAll = () => {
      for (const t of timers) window.clearTimeout(t);
      timers.length = 0;
      for (const el of [...flockEls.current, ...boatEls.current]) {
        if (!el) continue;
        for (const a of el.getAnimations()) a.cancel();
        el.style.visibility = "hidden";
      }
      flockBusy.clear();
      boatBusy.clear();
      pairs = 0;
      running = false;
    };

    // one pair crosses; when it is half way, the next pair is sent from the other side
    const startPair = (way: Way, progress: number) => {
      if (pairs >= MAX_PAIRS) return false;
      const flocks = FLOCKS.map((_, i) => i).filter((i) => !flockBusy.has(i));
      const boats = BOATS.map((_, i) => i).filter((i) => !boatBusy.has(i));
      if (!flocks.length || !boats.length) return false;
      const f = flocks[Math.floor(Math.random() * flocks.length)];
      const b = boats[Math.floor(Math.random() * boats.length)];
      const flockEl = flockEls.current[f];
      const boatEl = boatEls.current[b];
      if (!flockEl || !boatEl) return false;

      const duration = rand(34, 44) * 1000;
      const from = way === "ltr" ? -OFF : 100 + OFF;
      const to = way === "ltr" ? 100 + OFF : -OFF;
      flockEl.style.top = `${rand(6, 22)}cqh`;
      const dy = rand(-3, 3);
      const run = (
        el: HTMLElement | SVGElement,
        endY: number,
        release: () => void,
      ) => {
        el.dataset.way = way;
        el.style.visibility = "visible";
        for (const old of el.getAnimations()) old.cancel();
        const anim = el.animate(
          [
            { transform: `translate(${from}cqw, 0)` },
            { transform: `translate(${to}cqw, ${endY}cqh)` },
          ],
          { duration, easing: "linear", fill: "forwards" },
        );
        anim.currentTime = duration * progress;
        anim.onfinish = () => {
          el.style.visibility = "hidden";
          release();
        };
      };
      pairs += 1;
      flockBusy.add(f);
      boatBusy.add(b);
      run(flockEl, dy, () => {
        flockBusy.delete(f);
        pairs -= 1;
      });
      run(boatEl, 0, () => boatBusy.delete(b));

      timers.push(
        window.setTimeout(
          () => next(opposite(way)),
          Math.max(0, duration * (0.5 - progress)),
        ),
      );
      return true;
    };

    // send the next pair; if no flock is free yet, try again a moment later (the last pair is still on screen)
    const next = (way: Way) => {
      if (!running) return;
      if (!startPair(way, 0))
        timers.push(window.setTimeout(() => next(way), 250));
    };

    const sync = () => {
      if (onScreen && !document.hidden) {
        if (running) return;
        running = true;
        // the first pair is already part way across, so the background is never empty
        startPair(Math.random() < 0.5 ? "ltr" : "rtl", rand(0.2, 0.4));
      } else {
        stopAll();
      }
    };

    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        sync();
      },
      { root: getScreen() },
    );
    io.observe(host);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      stopAll();
    };
  }, []);

  return (
    <div ref={root} className="fx-traffic" aria-hidden="true">
      <div className="fx-birds">
        {FLOCKS.map((f, i) => (
          <div
            key={f.id}
            ref={(el) => {
              flockEls.current[i] = el;
            }}
            className="fx-flock"
          >
            {f.birds.map((b, k) => (
              <svg
                key={`${b.x}-${b.y}`}
                className="fx-gull"
                viewBox="0 0 40 16"
                aria-hidden="true"
                focusable="false"
                style={{
                  width: `${b.w}rem`,
                  left: `${b.x}rem`,
                  top: `${b.y}rem`,
                }}
              >
                <path
                  d="M2 11C8 3 14 3 20 10C26 3 32 3 38 11"
                  style={{ animationDelay: `${(i + k) * 0.3}s` }}
                />
              </svg>
            ))}
          </div>
        ))}
      </div>
      <div className="fx-boats">
        {BOATS.map((b, i) => (
          <span
            key={b.id}
            ref={(el) => {
              boatEls.current[i] = el;
            }}
            className="fx-boat"
            style={{ ["--bw" as string]: `${b.size}rem` }}
          >
            <svg viewBox="0 0 40 44" aria-hidden="true" focusable="false">
              <path d="M19 2 6 32h13Z" fill="#fff" />
              <path d="M22 8c8 6 12 14 13 24H22Z" fill="#f1f5f9" />
              <path d="M4 35h32l-5 6H9Z" fill="#fff" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
