"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { motion, reduced, UNFOLD_EVENT } from "@/lib/motion";
import { playSound } from "@/lib/sound";

// The invitation, closed. Two paper doors meet in the middle with a pearl at the seam. When the Opening's names
// have landed, the pearl lets go and the doors swing open in 3D, and the arch beyond them widens out from the middle
// while the scene settles back from close up, like a camera pulling away. The words are then revealed through a lens.
export function WelcomeFold() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const sec = el?.closest(".welcome") as HTMLElement | null;
      if (!el || !sec) return;
      if (reduced()) {
        el.style.display = "none";
        return;
      }
      const g = motion();
      const q = g.utils.selector(sec);

      // the closed state: everything beyond the doors waits
      g.set(q(".w-frame"), { clipPath: "inset(0 50% 0 50%)" });
      g.set(q(".w-frame-img"), { scale: 1.12 });
      g.set(q(".w-scene"), { scale: 1.2 });
      g.set(q(".fx-petals"), { opacity: 0 });
      g.set(q(".w-day, .w-date, .w-place"), { clipPath: "inset(0 50% 0 50%)" });
      g.set(q(".w-cue"), { clipPath: "inset(0 50% 0 50%)" });

      const lens = (
        tl: gsap.core.Timeline,
        sel: string,
        at: number,
        from: string,
        to: string,
      ) =>
        tl.fromTo(
          q(sel),
          { clipPath: "inset(0 50% 0 50%)", letterSpacing: from },
          {
            clipPath: "inset(0 0% 0 0%)",
            letterSpacing: to,
            duration: 1.5,
            ease: "power3.out",
            clearProps: "clipPath,letterSpacing",
          },
          at,
        );

      let started = false;
      const play = () => {
        if (started) return;
        started = true;
        const tl = g.timeline({
          delay: 0.1,
          defaults: { ease: "power3.inOut" },
          onComplete: () => {
            el.style.display = "none";
          },
        });
        tl.add(() => playSound("page"), 0)
          // the seal gives way and the two cloud banks part left and right
          .to(
            q(".w-seal"),
            { scale: 1.8, opacity: 0, duration: 0.8, ease: "power2.out" },
            0,
          )
          .to(
            q(".w-cloud-gate-l"),
            { xPercent: -108, opacity: 0, duration: 2.2 },
            0.18,
          )
          .to(
            q(".w-cloud-gate-r"),
            { xPercent: 108, opacity: 0, duration: 2.2 },
            0.18,
          )
          // the camera pulls back from the scene while the arch widens out from the middle
          .to(
            q(".w-scene"),
            { scale: 1, duration: 2.8, ease: "power2.out" },
            0.2,
          )
          .to(
            q(".w-frame"),
            { clipPath: "inset(0 0% 0 0%)", duration: 1.9 },
            0.55,
          )
          .to(
            q(".w-frame-img"),
            { scale: 1, duration: 2.8, ease: "power2.out" },
            0.55,
          )
          .to(q(".fx-petals"), { opacity: 1, duration: 2 }, 1.6);
        lens(tl, ".w-day", 1.3, "0.4em", "0em");
        lens(tl, ".w-date", 1.6, "0.7em", "0.22em");
        lens(tl, ".w-place", 2.3, "0.9em", "0.3em");
        tl.to(
          q(".w-cue"),
          {
            clipPath: "inset(0 0% 0 0%)",
            duration: 1.1,
            ease: "power3.out",
            clearProps: "clipPath",
          },
          2.9,
        );
      };

      window.addEventListener(UNFOLD_EVENT, play);
      // if there is no Opening (it never took the screen), unfold straight away
      if (!document.documentElement.classList.contains("is-shut")) play();

      // Subtle tactile 3D tilt on the open invitation card as the guest moves across it
      const center = q(".w-center")[0] as HTMLElement | undefined;
      const frame = q(".w-frame")[0] as HTMLElement | undefined;
      let offTilt: (() => void) | undefined;
      if (center && frame) {
        g.set([center, frame], { transformPerspective: 900 });
        const rxC = g.quickTo(center, "rotateX", { duration: 0.9, ease: "power3.out" });
        const ryC = g.quickTo(center, "rotateY", { duration: 0.9, ease: "power3.out" });
        const rxF = g.quickTo(frame, "rotateX", { duration: 1.1, ease: "power3.out" });
        const ryF = g.quickTo(frame, "rotateY", { duration: 1.1, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          if (!started) return;
          const r = sec.getBoundingClientRect();
          const kx = (e.clientX - r.left) / r.width - 0.5;
          const ky = (e.clientY - r.top) / r.height - 0.5;
          rxC(ky * -4);
          ryC(kx * 4);
          rxF(ky * -2);
          ryF(kx * 2);
        };
        const onLeave = () => {
          rxC(0);
          ryC(0);
          rxF(0);
          ryF(0);
        };
        sec.addEventListener("pointermove", onMove);
        sec.addEventListener("pointerleave", onLeave);
        offTilt = () => {
          sec.removeEventListener("pointermove", onMove);
          sec.removeEventListener("pointerleave", onLeave);
        };
      }

      return () => {
        window.removeEventListener(UNFOLD_EVENT, play);
        offTilt?.();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="w-fold" aria-hidden="true">
      <div className="w-cloud-gate w-cloud-gate-l">
        <span className="w-cg-puff w-cg-a" />
        <span className="w-cg-puff w-cg-b" />
        <span className="w-cg-puff w-cg-c" />
      </div>
      <div className="w-cloud-gate w-cloud-gate-r">
        <span className="w-cg-puff w-cg-a" />
        <span className="w-cg-puff w-cg-b" />
        <span className="w-cg-puff w-cg-c" />
      </div>
      <span className="w-seal" data-pearl />
    </div>
  );
}
