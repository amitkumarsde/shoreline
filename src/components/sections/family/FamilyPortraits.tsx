"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { motion, reduced } from "@/lib/motion";
import { playPearl } from "@/lib/sound";

// Pure-vector sacred lineage reveal: draws the twin silk threads and 8-petal lotus mandala
// connecting both family pillars without using any portrait images.
export function FamilyPortraits() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sec = root.current?.closest("section") as HTMLElement | null;
      if (!sec) return;
      const g = motion();
      const words = sec.querySelectorAll(
        ".f-role, .f-name, .f-of, .f-parents, .f-small",
      );
      const mandalaPaths = sec.querySelectorAll(
        ".f-lineage-thread, .f-union-arc, .f-lotus-ring, .f-lotus-petal",
      );
      const lotus = sec.querySelector(".f-lotus");
      const core = sec.querySelector(".f-lotus-core");

      if (reduced()) return;

      g.from(words, {
        clipPath: "inset(0 0 100% 0)",
        y: 8,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.04,
        clearProps: "clipPath,y",
        scrollTrigger: {
          trigger: sec.querySelector(".f-groups"),
          start: "top 78%",
          once: true,
        },
      });

      g.set(mandalaPaths, { strokeDasharray: 1, strokeDashoffset: 1 });
      if (core) g.set(core, { scale: 0, transformOrigin: "center center" });

      const tl = g.timeline({
        scrollTrigger: {
          trigger: sec.querySelector(".f-union"),
          start: "top 82%",
          once: true,
        },
        onStart: () => playPearl(),
      });

      tl.to(sec.querySelectorAll(".f-lineage-thread"), {
        strokeDashoffset: 0,
        duration: 1.1,
        ease: "power2.inOut",
        stagger: 0.12,
      })
        .to(
          sec.querySelectorAll(".f-lotus-ring, .f-lotus-petal"),
          {
            strokeDashoffset: 0,
            duration: 1.2,
            ease: "power2.out",
            stagger: 0.05,
          },
          0.35,
        )
        .to(
          sec.querySelector(".f-union-arc"),
          { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" },
          0.4,
        );

      if (core) {
        tl.to(
          core,
          { scale: 1, duration: 0.6, ease: "back.out(2)" },
          0.95,
        );
      }

      if (lotus) {
        g.to(lotus, {
          rotation: 360,
          duration: 48,
          repeat: -1,
          ease: "none",
          transformOrigin: "center center",
        });
      }
    },
    { scope: root },
  );

  return <div ref={root} className="f-lineage-hook" aria-hidden="true" />;
}
