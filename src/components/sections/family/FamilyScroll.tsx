"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { motion, reduced } from "@/lib/motion";
import { getScreen } from "@/lib/screen";
import { playSound } from "@/lib/sound";

// The one card of Family. Tap it to turn it between the bride's family (front) and the groom's family (back).
// The page never stops here: it is one screen like every other section.
export function FamilyScroll({
  children,
  brideLabel,
  groomLabel,
}: {
  children: ReactNode;
  brideLabel: string;
  groomLabel: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const flipped = useRef(false);
  const visible = useRef(false);
  const touched = useRef(0);
  const flipTl = useRef<ReturnType<
    ReturnType<typeof motion>["timeline"]
  > | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
      },
      { root: getScreen(), threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    const scene = el?.querySelector(".f-card-scene") as HTMLElement | null;
    const card = el?.querySelector(".f-card-flip") as HTMLElement | null;
    const groups = el?.querySelector(".f-groups") as HTMLElement | null;
    const btn = el?.querySelector(".f-turn-btn") as HTMLButtonElement | null;
    if (!el || !scene || !card || !groups) return;
    groups.classList.add("is-in");
    motion().set(card, { rotateY: 0, opacity: 1, transformPerspective: 1200 });

    const flipCard = () => {
      el.classList.add("has-moved"); // the helper has done its job
      playSound("turn");
      const g = motion();
      const next = !flipped.current;
      flipped.current = next;
      if (btn) {
        btn.setAttribute("aria-pressed", String(next));
        const label = btn.querySelector("span");
        if (label) label.textContent = next ? brideLabel : groomLabel;
      }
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
    const onUserFlip = () => {
      touched.current = Date.now();
      flipCard();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onUserFlip();
      }
    };

    scene.setAttribute("role", "button");
    scene.setAttribute("tabindex", "0");
    scene.setAttribute(
      "aria-label",
      "Flip card between bride and groom family",
    );
    scene.addEventListener("click", onUserFlip);
    scene.addEventListener("keydown", onKeyDown);
    btn?.addEventListener("click", onUserFlip);
    const id = setInterval(() => {
      if (!visible.current || reduced() || Date.now() - touched.current < 8000)
        return;
      flipCard();
    }, 8000);
    return () => {
      clearInterval(id);
      flipTl.current?.kill();
      scene.removeEventListener("click", onUserFlip);
      scene.removeEventListener("keydown", onKeyDown);
      btn?.removeEventListener("click", onUserFlip);
    };
  }, [brideLabel, groomLabel]);

  return (
    <div ref={root} className="f-scroll is-settled">
      {children}
    </div>
  );
}
