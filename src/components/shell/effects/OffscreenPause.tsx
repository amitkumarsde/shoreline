"use client";

import { useEffect } from "react";
import { getScreen } from "@/lib/screen";

// Every section gets `is-off` while it is far from view, so its endless CSS animations pause (see global.css).
// One observer for the whole invitation, so the phone only animates what can be seen.
export function OffscreenPause() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          e.target.classList.toggle("is-off", !e.isIntersecting);
      },
      { root: getScreen(), rootMargin: "50% 0px" },
    );
    for (const s of document.querySelectorAll(".content > section"))
      io.observe(s);
    return () => io.disconnect();
  }, []);
  return null;
}
