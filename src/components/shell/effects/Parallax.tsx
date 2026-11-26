"use client";

import { useEffect, useRef } from "react";
import { onScrollFrame } from "@/lib/scroll";

// Moves its layer slower than the page while its section is on screen (depth).
export function Parallax({
  speed,
  className,
  children,
}: {
  speed: number;
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = el.parentElement;
    return onScrollFrame((screen) => {
      if (!host) return;
      const top = host.getBoundingClientRect().top - screen.top;
      if (top > screen.height || top < -host.offsetHeight) return;
      const shift = -top * speed;
      return () => {
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      };
    });
  }, [speed]);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {children}
    </div>
  );
}
