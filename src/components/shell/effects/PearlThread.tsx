"use client";

import { useEffect, useRef } from "react";
import { getScreen } from "@/lib/screen";

// A whisper-thin gold thread along the right edge of the invitation with a luminous pearl
// that glides from top to bottom as the guest journeys through the chapters.
export function PearlThread() {
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const screen = getScreen();
    const el = rail.current;
    if (!screen || !el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const max = screen.scrollHeight - screen.clientHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, screen.scrollTop / max)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    screen.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(screen);
    return () => {
      screen.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rail} className="fx-thread" aria-hidden="true">
      <span className="fx-thread-line" />
      <span className="fx-thread-fill" />
      <span className="fx-thread-pearl" />
    </div>
  );
}
