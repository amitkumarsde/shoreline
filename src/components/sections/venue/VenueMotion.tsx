"use client";

import { useGSAP } from "@gsap/react";
import { motion, reduced } from "@/lib/motion";

// Cinematic destination reveal for Venue: begins with a tight cropped, slightly tilted frame
// and pulls back like a camera lens as the map expands, followed by coordinated typography reveals.
export function VenueMotion() {
  useGSAP(() => {
    const sec = document.getElementById("venue");
    if (!sec || reduced()) return;

    const g = motion();
    const q = g.utils.selector(sec);

    const tl = g.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: {
        trigger: sec,
        start: "top 72%",
        once: true,
      },
    });

    tl.fromTo(
      q(".v-frame"),
      { transformPerspective: 900, rotateX: 8, scale: 1.06, y: 18 },
      {
        rotateX: 0,
        scale: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        clearProps: "transform",
      },
      0,
    )
      .fromTo(
        q(".v-map"),
        { clipPath: "circle(12% at 50% 45%)" },
        {
          clipPath: "circle(100% at 50% 50%)",
          duration: 1.7,
          ease: "power3.inOut",
          clearProps: "clipPath",
        },
        0,
      )
      .fromTo(
        q(".v-tick"),
        {
          clipPath: (i: number) =>
            [
              "inset(0% 100% 100% 0%)",
              "inset(0% 0% 100% 100%)",
              "inset(100% 100% 0% 0%)",
              "inset(100% 0% 0% 100%)",
            ][i],
          opacity: 0,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 0.75,
          duration: 1,
          stagger: 0.08,
          ease: "power3.inOut",
          clearProps: "clipPath",
        },
        0.25,
      )
      .fromTo(
        q(".v-eyebrow"),
        { clipPath: "inset(0 50% 0 50%)", letterSpacing: "0.5em" },
        {
          clipPath: "inset(0 0% 0 0%)",
          letterSpacing: "0.26em",
          duration: 1.1,
          clearProps: "clipPath,letterSpacing",
        },
        0.35,
      )
      .fromTo(
        q(".v-name"),
        { clipPath: "inset(100% 0 0 0)", y: 12 },
        {
          clipPath: "inset(0% 0 0 0)",
          y: 0,
          duration: 1.1,
          clearProps: "clipPath,transform",
        },
        0.5,
      )
      .fromTo(
        q(".v-address"),
        { clipPath: "inset(0 0 100% 0)", opacity: 0 },
        {
          clipPath: "inset(0 0 0% 0)",
          opacity: 1,
          duration: 0.9,
          clearProps: "clipPath,opacity",
        },
        0.68,
      )
      .fromTo(
        q(".v-actions, .v-travel-carousel"),
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          clearProps: "transform,opacity",
        },
        0.8,
      );
  }, []);

  return null;
}
