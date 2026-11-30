"use client";

import { useRef } from "react";
import { GoldAmpersand } from "@/components/ui/Ornament";
import { motion, reduced } from "@/lib/motion";
import { playSound } from "@/lib/sound";
import { useFitName } from "@/lib/useFitName";

// A name as separate letters, so each one can be the landing place of the same letter in the Opening.
function Word({ text, who }: { text: string; who: "b" | "g" }) {
  return (
    <>
      {[...text].map((ch, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the letters never change
        <span key={i} className="wn-ch" data-k={`${who}${i}`}>
          {ch}
        </span>
      ))}
    </>
  );
}

// The couple's names. The letters arrive from the Opening. Tap the names to have them written again (with the pen sound).
export function WelcomeNames({
  bride,
  groom,
  replay,
}: {
  bride: string;
  groom: string;
  replay: string;
}) {
  const root = useRef<HTMLHeadingElement>(null);
  const n1 = useRef<HTMLSpanElement>(null);
  const n2 = useRef<HTMLSpanElement>(null);
  useFitName(n1, bride);
  useFitName(n2, groom);

  const rewrite = () => {
    playSound("pen");
    if (reduced() || !root.current) return;
    const names = root.current.querySelectorAll(".w-name");
    motion().fromTo(
      names,
      { clipPath: "inset(-20% 100% -30% 0)" },
      {
        clipPath: "inset(-20% 0% -30% 0)",
        duration: 2.2,
        ease: "power1.inOut",
        stagger: 1.5,
        clearProps: "clipPath",
        overwrite: true,
      },
    );
  };

  return (
    <h1 ref={root} id="welcome-title" className="w-names">
      <button
        type="button"
        className="w-names-btn"
        onClick={rewrite}
        aria-label={`${bride} and ${groom}. ${replay}`}
      >
        <span ref={n1} className="w-name w-name-1" aria-hidden="true">
          <Word text={bride} who="b" />
        </span>
        <GoldAmpersand />
        <span ref={n2} className="w-name w-name-2" aria-hidden="true">
          <Word text={groom} who="g" />
        </span>
      </button>
    </h1>
  );
}
