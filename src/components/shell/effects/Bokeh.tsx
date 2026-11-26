"use client";

import { useEffect, useRef } from "react";

// Soft out-of-focus lights drifting over the invitation, drawn on one small canvas.
// Weaker phones get fewer lights; reduced-motion phones get none.
type Light = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
};

const FPS = 30;
const TINTS = ["255,255,255", "214,236,248", "255,244,214"];

function makeSprite(tint: string) {
  const size = 64;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  if (!g) return c;
  const grad = g.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  grad.addColorStop(0, `rgba(${tint},0.3)`);
  grad.addColorStop(0.55, `rgba(${tint},0.14)`);
  grad.addColorStop(0.8, `rgba(${tint},0.05)`);
  grad.addColorStop(1, `rgba(${tint},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export function Bokeh() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (
      !canvas ||
      !ctx ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const weak = (navigator.hardwareConcurrency ?? 8) <= 4;
    const count = weak ? 7 : 14;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const sprites = TINTS.map(makeSprite);
    let w = 0;
    let h = 0;
    let lights: Light[] = [];

    const size = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lights = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 10 + Math.random() * 26,
        vx: (Math.random() - 0.5) * 4,
        vy: -2 - Math.random() * 5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.8,
      }));
    };
    size();

    let raf = 0;
    let last = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - last < 1000 / FPS) return;
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      ctx.clearRect(0, 0, w, h);
      lights.forEach((l, i) => {
        l.x += l.vx * dt;
        l.y += l.vy * dt;
        if (l.y < -l.r * 2) l.y = h + l.r * 2;
        if (l.x < -l.r * 2) l.x = w + l.r;
        if (l.x > w + l.r * 2) l.x = -l.r;
        ctx.globalAlpha =
          0.35 +
          0.45 * (0.5 + 0.5 * Math.sin((now / 1000) * l.speed + l.phase));
        ctx.drawImage(
          sprites[i % sprites.length],
          l.x - l.r,
          l.y - l.r,
          l.r * 2,
          l.r * 2,
        );
      });
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };
    start();
    document.addEventListener("visibilitychange", start);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("resize", size);
    };
  }, []);

  return <canvas ref={ref} className="fx-bokeh" />;
}
