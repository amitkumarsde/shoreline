"use client";

import { useEffect, useState } from "react";

export type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function remaining(target: number, now: number): Remaining {
  const ms = Math.max(0, target - now);
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor(s / 3600) % 24,
    minutes: Math.floor(s / 60) % 60,
    seconds: s % 60,
    done: ms === 0,
  };
}

/** Time left until `iso`, ticking on each whole second. Null until mounted (no hydration mismatch). */
export function useCountdown(iso: string) {
  const [left, setLeft] = useState<Remaining | null>(null);

  useEffect(() => {
    const target = Date.parse(iso);
    let timer = 0;
    const tick = () => {
      const now = Date.now();
      setLeft(remaining(target, now));
      timer = window.setTimeout(tick, 1000 - (now % 1000) + 5);
    };
    tick();
    return () => clearTimeout(timer);
  }, [iso]);

  return left;
}
