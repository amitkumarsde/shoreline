"use client";

import { useEffect, useId, useRef, useState } from "react";
import { getScreen } from "@/lib/screen";

type ShoreBorderProps = {
  fromColor: string;
  flip?: boolean;
  className?: string;
};

/** Organic shoreline-contour divider with a self-drawing gold-leaf hairline. */
export function ShoreBorder({
  fromColor,
  flip = false,
  className = "",
}: ShoreBorderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  const gid = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setDrawn(true);
        io.disconnect();
      },
      { root: getScreen(), threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const wavePath = flip
    ? "M0 0 H375 V14 C310 26 245 4 185 16 C125 28 60 6 0 18 Z"
    : "M0 0 H375 V18 C315 6 250 28 190 16 C130 4 65 26 0 14 Z";

  const goldLine = flip
    ? "M0 18 C60 6 125 28 185 16 C245 4 310 26 375 14"
    : "M0 14 C65 26 130 4 190 16 C250 28 315 6 375 18";

  return (
    <div
      ref={ref}
      className={`shore-border${drawn ? " is-drawn" : ""} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 375 32" preserveAspectRatio="none">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8f6b2e" stopOpacity="0.2" />
            <stop offset="0.3" stopColor="#e7cf96" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#b8924a" stopOpacity="0.95" />
            <stop offset="0.7" stopColor="#f1dfae" stopOpacity="0.85" />
            <stop offset="1" stopColor="#8f6b2e" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path d={wavePath} fill={fromColor} fillOpacity="0.72" />
        <path
          d={goldLine}
          className="shore-border-gold"
          stroke={`url(#${gid})`}
          strokeWidth="1"
          fill="none"
          pathLength={1}
        />
      </svg>
    </div>
  );
}
