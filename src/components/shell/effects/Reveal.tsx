"use client";

import { useEffect } from "react";
import { getScreen } from "@/lib/screen";

// Adds `is-in` to every [data-reveal] element the first time it scrolls into view.
export function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { root: getScreen(), rootMargin: "0px 0px -12% 0px" },
    );
    for (const el of document.querySelectorAll("[data-reveal]")) io.observe(el);
    return () => io.disconnect();
  }, []);
  return null;
}
