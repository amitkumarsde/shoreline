"use client";

import { useEffect, useRef, useState } from "react";
import { getScreen } from "@/lib/screen";
import { playSound } from "@/lib/sound";

// A gold thread draws in from each family and ties a knot in the centre. Tap the knot to tie it again.
export function FamilyKnot({ label }: { label: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [take, setTake] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setTake(1);
        io.disconnect();
      },
      { root: getScreen(), rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!take) return;
    const id = setTimeout(() => playSound("thread"), 1400);
    return () => clearTimeout(id);
  }, [take]);

  return (
    <button
      ref={ref}
      type="button"
      className={`f-knot${take ? " is-tied" : ""}`}
      onClick={() => setTake((n) => n + 1)}
      aria-label={label}
    >
      <svg key={take} viewBox="0 0 300 90" aria-hidden="true">
        <defs>
          <linearGradient id="f-gold" x1="0" x2="1">
            <stop offset="0" stopColor="#a97f33" />
            <stop offset="0.5" stopColor="#d9b865" />
            <stop offset="1" stopColor="#a97f33" />
          </linearGradient>
        </defs>
        <path
          className="f-thread f-thread-l"
          pathLength={1}
          d="M75 2C75 40 112 58 146 58"
        />
        <path
          className="f-thread f-thread-r"
          pathLength={1}
          d="M225 2C225 40 188 58 154 58"
        />
        <path
          className="f-thread f-loop"
          pathLength={1}
          d="M146 58c-14-2-18-18-6-20 8-1 10 10 10 20 0-10 2-21 10-20 12 2 8 18-6 20M150 58c-6 10-14 18-22 22M150 58c6 10 14 18 22 22"
        />
      </svg>
      <span className="f-knot-pearl" data-pearl />
      <span className="f-ring" />
      <span className="f-ring f-ring-2" />
    </button>
  );
}
