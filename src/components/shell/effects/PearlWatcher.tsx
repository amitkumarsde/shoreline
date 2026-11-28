"use client";

import { useEffect } from "react";
import { getScreen } from "@/lib/screen";
import { playPearl } from "@/lib/sound";

// Every pearl marked data-pearl is white until it is on screen. When it comes into view it turns gold and plays the
// pearl sound; when it leaves it goes white again, so it does the same every time the guest comes back to it.
export function PearlWatcher() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        let entered = false;
        for (const e of entries) {
          const gold = e.target.classList.contains("is-gold");
          if (e.isIntersecting && !gold) {
            e.target.classList.add("is-gold");
            entered = true;
          } else if (!e.isIntersecting && gold) {
            e.target.classList.remove("is-gold");
          }
        }
        if (entered) playPearl();
      },
      { root: getScreen(), threshold: 0.9 },
    );
    const seen = new WeakSet<Element>();
    const watch = (root: ParentNode) => {
      for (const el of root.querySelectorAll("[data-pearl]")) {
        if (seen.has(el)) continue;
        seen.add(el);
        io.observe(el);
      }
    };
    watch(document);
    // pearls that appear later (a new section opening, a list changing)
    const mo = new MutationObserver(() => watch(document));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
