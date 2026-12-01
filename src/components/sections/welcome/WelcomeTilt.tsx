"use client";

import { useEffect } from "react";
import { getScreen } from "@/lib/screen";

/** Subtle pointer / device-tilt micro-parallax for Welcome's layered stationery. */
export function WelcomeTilt() {
  useEffect(() => {
    const el = document.getElementById("top");
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let shown = "";
    // the phone tilts all the time: only follow it while Welcome is on screen (a write restyles the whole section)
    let onScreen = true;
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
      },
      { root: getScreen() },
    );
    io.observe(el);

    const commit = () => {
      raf = 0;
      const x = tx.toFixed(3);
      const y = ty.toFixed(3);
      if (`${x} ${y}` === shown) return;
      shown = `${x} ${y}`;
      el.style.setProperty("--tx", x);
      el.style.setProperty("--ty", y);
    };

    const schedule = (nx: number, ny: number) => {
      if (!onScreen) return;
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
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onPointer);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("deviceorientation", onOrient);
    };
  }, []);

  return null;
}
