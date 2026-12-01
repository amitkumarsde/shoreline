"use client";

import { userData } from "@content/user-data";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef } from "react";
import { motion, reduced, UNFOLD_EVENT } from "@/lib/motion";
import { playSound, startMusic } from "@/lib/sound";

// The invitation, closed. Two paper doors meet in the middle with a pearl at the seam. When the Opening's names
// have landed, the pearl lets go and the doors swing open in 3D, and the arch beyond them widens out from the middle
// while the scene settles back from close up, like a camera pulling away. The words are then revealed through a lens.
export function WelcomeFold() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const start = () => startMusic(userData.wedding.music.url);
    window.addEventListener(UNFOLD_EVENT, start, { once: true });
    return () => window.removeEventListener(UNFOLD_EVENT, start);
  }, []);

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
      // the frame fades in (no clip edge that could show as a straight line while it opens)
      g.set(q(".w-frame"), { opacity: 0 });
      g.set(q(".w-door"), { opacity: 0, "--door-center": 0 });
      g.set(q(".w-frame-img"), { scale: 1.12 });
      g.set(q(".w-scene"), { scale: 1.2 });
      g.set(q(".fx-petals"), { opacity: 0 });
      g.set(q(".w-eyebrow, .w-title, .w-invite, .w-div, .w-place"), {
        clipPath: "inset(0 50% 0 50%)",
      });
      g.set(q(".w-cue"), { clipPath: "inset(0 50% 0 50%)" });

      // each line opens from the middle with a clip only: its letter-spacing is never animated, because that changes
      // where lines wrap and would move the names below it while the invitation opens
      const lens = (tl: gsap.core.Timeline, sel: string, at: number) =>
        tl.fromTo(
          q(sel),
          { clipPath: "inset(0 50% 0 50%)" },
          {
            clipPath: "inset(0 0% 0 0%)",
            duration: 1.5,
            ease: "power3.out",
            clearProps: "clipPath",
          },
          at,
        );

      let started = false;
      const play = () => {
        if (started) return;
        started = true;
        const tl = g.timeline({
          defaults: { ease: "power2.inOut" },
          onComplete: () => {
            el.style.display = "none";
          },
        });
        // 0s–4s: all three together in 4s — Opening's gate expands, Welcome frame fades in, and full solid door fades in (no center line)
        tl.to(q(".w-scene"), { scale: 1, duration: 4.0, ease: "power2.out" }, 0)
          .to(
            q(".w-frame"),
            {
              opacity: 1,
              duration: 4.0,
              ease: "power2.out",
              clearProps: "opacity",
            },
            0,
          )
          .to(
            q(".w-frame-img"),
            { scale: 1, duration: 4.0, ease: "power2.out" },
            0,
          )
          .to(
            q(".w-door"),
            { opacity: 1, duration: 4.0, ease: "power2.out" },
            0,
          )
          // 4s–4.5s: 0.5s break, 4.5s–5.5s: visible door center line in 1s, 5.5s–6s: 0.5s break
          .to(
            q(".w-door"),
            { "--door-center": 1, duration: 1.0, ease: "power2.inOut" },
            4.5,
          )
          // 6s–10s: open the white double door in 4s
          .add(() => playSound("door"), 6.0)
          .to(
            q(".w-door-l"),
            { xPercent: -102, opacity: 0, duration: 4.0 },
            6.0,
          )
          .to(q(".w-door-r"), { xPercent: 102, opacity: 0, duration: 4.0 }, 6.0)
          // 10s–11s: 1s break, then 11s+: start the Welcome content animation
          .to(q(".fx-petals"), { opacity: 1, duration: 1.5 }, 11.0);
        lens(tl, ".w-eyebrow", 11.0);
        lens(tl, ".w-div-a", 11.2);
        lens(tl, ".w-title", 11.4);
        lens(tl, ".w-invite", 11.7);
        lens(tl, ".w-div-b", 11.9);
        lens(tl, ".w-place", 12.2);
        tl.to(
          q(".w-cue"),
          {
            clipPath: "inset(0 0% 0 0%)",
            duration: 1.2,
            ease: "power3.out",
            clearProps: "clipPath",
          },
          12.6,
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
        g.set([center, frame], {
          transformPerspective: 900,
          rotationX: 0,
          rotationY: 0,
        });
        const onMove = (e: PointerEvent) => {
          if (!started) return;
          const r = sec.getBoundingClientRect();
          const kx = (e.clientX - r.left) / r.width - 0.5;
          const ky = (e.clientY - r.top) / r.height - 0.5;
          g.to(center, {
            rotationX: ky * -4,
            rotationY: kx * 4,
            duration: 0.9,
            ease: "power3.out",
            overwrite: "auto",
          });
          g.to(frame, {
            rotationX: ky * -2,
            rotationY: kx * 2,
            duration: 1.1,
            ease: "power3.out",
            overwrite: "auto",
          });
        };
        const onLeave = () => {
          g.to(center, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.9,
            ease: "power3.out",
            overwrite: "auto",
          });
          g.to(frame, {
            rotationX: 0,
            rotationY: 0,
            duration: 1.1,
            ease: "power3.out",
            overwrite: "auto",
          });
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
      <div className="w-door w-door-l" />
      <div className="w-door w-door-r" />
    </div>
  );
}
