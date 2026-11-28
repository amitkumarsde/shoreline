"use client";

import { useEffect, useState } from "react";
import { getScreen } from "@/lib/screen";

/** Tracks which section ID is currently centered in `#screen`. */
export function useScrollSpy(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const screen = getScreen();
    if (!screen || !ids.length) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!elements.length) return;

    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        }
        if (!visible.size) return;
        let bestId = "";
        let bestRatio = -1;
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) setActive(bestId);
      },
      {
        root: screen,
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0, 0.25, 0.5, 0.75],
      },
    );

    for (const el of elements) io.observe(el);
    return () => io.disconnect();
  }, [ids]);

  return active;
}
