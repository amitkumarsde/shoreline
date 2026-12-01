"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { motion, reduced } from "@/lib/motion";
import { playSound } from "@/lib/sound";

// The one card of Family. Tap it to turn it between the bride's family (front) and the groom's family (back).
// The page never stops here: it is one screen like every other section.
export function FamilyScroll({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const flipped = useRef(false);
  const flipTl = useRef<ReturnType<
    ReturnType<typeof motion>["timeline"]
  > | null>(null);

  useEffect(() => {
    const el = root.current;
    const scene = el?.querySelector(".f-card-scene") as HTMLElement | null;
    const card = el?.querySelector(".f-card-flip") as HTMLElement | null;
    const groups = el?.querySelector(".f-groups") as HTMLElement | null;
    if (!el || !scene || !card || !groups) return;
    groups.classList.add("is-in");
    motion().set(card, { rotateY: 0, opacity: 1, transformPerspective: 1200 });

    const flipCard = () => {
      el.classList.add("has-moved"); // the helper has done its job
      playSound("turn");
      const g = motion();
      const next = !flipped.current;
      flipped.current = next;
      if (reduced()) {
        g.set(card, { rotateY: next ? 180 : 0, opacity: 1 });
        return;
      }
      flipTl.current?.kill();
      flipTl.current = g
        .timeline()
        .to(
          card,
          { rotateY: next ? 180 : 0, duration: 0.85, ease: "power2.inOut" },
          0,
        )
        .to(card, { opacity: 0.15, duration: 0.425, ease: "sine.in" }, 0)
        .to(card, { opacity: 1, duration: 0.425, ease: "sine.out" }, 0.425);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flipCard();
      }
    };

    scene.setAttribute("role", "button");
    scene.setAttribute("tabindex", "0");
    scene.setAttribute(
      "aria-label",
      "Flip card between bride and groom family",
    );
    scene.addEventListener("click", flipCard);
    scene.addEventListener("keydown", onKeyDown);
    return () => {
      flipTl.current?.kill();
      scene.removeEventListener("click", flipCard);
      scene.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={root} className="f-scroll is-settled">
      {children}
    </div>
  );
}
