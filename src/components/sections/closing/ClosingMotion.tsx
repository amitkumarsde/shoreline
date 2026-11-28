"use client";

import { useGSAP } from "@gsap/react";
import { motion, reduced } from "@/lib/motion";

// Closing choreography: mirrors the Opening's four gold corners and faint monograms,
// settles an envelope-inspired keepsake card with 3D perspective, and reconstructs
// the couple's names and wedding date into a calm, balanced final state.
export function ClosingMotion() {
  useGSAP(() => {
    const sec = document.getElementById("closing");
    if (!sec || reduced()) return;

    const g = motion();
    const q = g.utils.selector(sec);

    const tl = g.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: {
        trigger: sec,
        start: "top 68%",
        once: true,
      },
    });

    // 1. Four gold corners draw in from where they stand (echoing Opening)
    tl.fromTo(
      q(".cl-corner"),
      {
        clipPath: (i: number) =>
          [
            "inset(0% 100% 100% 0%)",
            "inset(0% 0% 100% 100%)",
            "inset(100% 100% 0% 0%)",
            "inset(100% 0% 0% 100%)",
          ][i],
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
        stagger: 0.1,
        ease: "power3.inOut",
        clearProps: "clipPath",
      },
      0,
    )
      // 2. Faint monograms drift gently into place behind the card
      .fromTo(
        q(".cl-mono-a"),
        { xPercent: -20, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 1.8, ease: "expo.out" },
        0.1,
      )
      .fromTo(
        q(".cl-mono-b"),
        { xPercent: 20, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 1.8, ease: "expo.out" },
        0.1,
      )
      // 3. Keepsake invitation card unfolds with subtle 3D perspective
      .fromTo(
        q(".cl-card"),
        {
          transformPerspective: 900,
          rotateX: 12,
          y: 22,
          opacity: 0,
        },
        {
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 1.4,
          clearProps: "transform,opacity",
        },
        0.15,
      )
      .fromTo(
        q(".cl-seal"),
        { scale: 0.4, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: "back.out(1.6)",
          clearProps: "transform,opacity",
        },
        0.45,
      )
      .fromTo(
        q(".cl-crest path"),
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.4,
          stagger: 0.15,
          ease: "power2.inOut",
        },
        0.4,
      )
      // 4. Couple's names & wedding date reconstruct through coordinated lens reveals
      .fromTo(
        q(".cl-names"),
        { clipPath: "inset(0 50% 0 50%)", y: 8 },
        {
          clipPath: "inset(0 0% 0 0%)",
          y: 0,
          duration: 1.2,
          clearProps: "clipPath,transform",
        },
        0.55,
      )
      .fromTo(
        q(".cl-date"),
        { clipPath: "inset(0 50% 0 50%)", letterSpacing: "0.6em" },
        {
          clipPath: "inset(0 0% 0 0%)",
          letterSpacing: "0.26em",
          duration: 1.2,
          clearProps: "clipPath,letterSpacing",
        },
        0.72,
      )
      // 5. Rule, guest dedication, and credit settle calmly
      .fromTo(
        q(".cl-for, .cl-credit"),
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.14,
          clearProps: "transform,opacity",
        },
        0.9,
      );

    // Interactive foil sheen & 3D micro-tilt on the keepsake card
    const card = q(".cl-card")[0] as HTMLElement | undefined;
    if (!card) return;
    g.set(card, { transformPerspective: 900 });
    const rx = g.quickTo(card, "rotateX", { duration: 0.9, ease: "power3.out" });
    const ry = g.quickTo(card, "rotateY", { duration: 0.9, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      rx((py - 0.5) * -5);
      ry((px - 0.5) * 5);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
    };
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);
    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
