"use client";

import { useEffect, useRef } from "react";
import { getScreen } from "@/lib/screen";

/** Gentle starlight-on-water reflection along the bottom edge of Closing. */
export function WaterShimmer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = false;
    let raf = 0;

    const streaks = Array.from({ length: 18 }, (_, i) => ({
      y: 0.18 + (i / 18) * 0.72,
      w: 0.12 + ((i * 37) % 100) / 380,
      speed: 0.35 + ((i * 19) % 10) * 0.06,
      phase: i * 1.17,
      gold: i % 3 === 0,
    }));

    const resize = () => {
      const w = Math.max(1, canvas.clientWidth);
      const h = Math.max(1, canvas.clientHeight);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      const t = now * 0.001;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      for (const s of streaks) {
        const alpha = 0.08 + 0.14 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        const xOffset = Math.sin(t * 0.4 + s.phase) * width * 0.07;
        const sw = width * s.w;
        const cx = width * 0.5 + xOffset;
        const grad = ctx.createLinearGradient(cx - sw, 0, cx + sw, 0);
        const rgb = s.gold ? "231, 207, 150" : "220, 236, 244";
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.5, `rgba(${rgb}, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(cx - sw, s.y * height, sw * 2, 1.5);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { root: getScreen(), threshold: 0.05 },
    );
    io.observe(canvas);

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="cl-shimmer" aria-hidden="true" />;
}
