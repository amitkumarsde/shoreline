"use client";

import { useEffect, useRef, useState } from "react";
import { getScreen } from "@/lib/screen";

/**
 * Returns 0→1 progress of an element's visibility within the scroll container.
 * 0 = element just entered from the bottom, 1 = element is about to leave at the top.
 * Optional `offset` shifts the measurement zone (e.g. 0.2 means start tracking
 * when the element is 20% into the viewport).
 */
export function useScrollProgress(offset = 0) {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const screen = getScreen();
    if (!el || !screen) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const sRect = screen.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      const viewH = sRect.height * (1 - offset);
      const top = eRect.top - sRect.top - sRect.height + sRect.height * offset;
      const range = eRect.height + viewH;
      const p = range > 0 ? Math.min(1, Math.max(0, -top / range)) : 0;
      setProgress(p);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    screen.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => {
      screen.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [offset]);

  return { ref, progress };
}

/**
 * Returns true once the element has entered the viewport (stays true forever).
 * Uses IntersectionObserver with the phone screen as root.
 */
export function useInView(rootMargin = "0px 0px -15% 0px") {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setInView(true);
        io.disconnect();
      },
      { root: getScreen(), rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}
