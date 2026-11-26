"use client";

import { useEffect } from "react";
import { getScreen } from "@/lib/screen";

// Adds `is-off` to a section while it is far from view, so its endless animations pause.
export function OffscreenPause({ target }: { target: string }) {
  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => el.classList.toggle("is-off", !e.isIntersecting),
      {
        root: getScreen(),
        rootMargin: "50% 0px",
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  return null;
}
