"use client";

import { useEffect } from "react";
import { getScreen } from "@/lib/screen";

// Reveals the family gold arch when the section enters the viewport.
export function FamilyReveal() {
  useEffect(() => {
    const section = document.getElementById("family");
    const arch = section?.querySelector<HTMLElement>(".f-arch");
    if (!section || !arch) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        arch.style.clipPath = "inset(0 0 0 0)";
        io.disconnect();
      },
      { root: getScreen(), rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  return null;
}
