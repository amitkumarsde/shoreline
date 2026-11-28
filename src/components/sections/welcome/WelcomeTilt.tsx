"use client";

import { useEffect } from "react";

/** Subtle pointer / device-tilt micro-parallax for Welcome's layered stationery. */
export function WelcomeTilt() {
  useEffect(() => {
    const el = document.getElementById("top");
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;

    const commit = () => {
      raf = 0;
      el.style.setProperty("--tx", tx.toFixed(3));
      el.style.setProperty("--ty", ty.toFixed(3));
    };

    const schedule = (nx: number, ny: number) => {
      tx = Math.max(-1, Math.min(1, nx));
      ty = Math.max(-1, Math.min(1, ny));
      if (!raf) raf = requestAnimationFrame(commit);
    };

    const onPointer = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const nx = ((e.clientX - box.left) / box.width - 0.5) * 2;
      const ny = ((e.clientY - box.top) / box.height - 0.5) * 2;
      schedule(nx, ny);
    };

    const onLeave = () => schedule(0, 0);

    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      schedule(e.gamma / 28, (e.beta - 42) / 28);
    };

    el.addEventListener("pointermove", onPointer, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("deviceorientation", onOrient, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onPointer);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("deviceorientation", onOrient);
    };
  }, []);

  return null;
}
