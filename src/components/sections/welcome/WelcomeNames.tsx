"use client";

import { useState } from "react";
import { GoldAmpersand } from "@/components/ui/Ornament";
import { playSound } from "@/lib/sound";

// The names write themselves in calligraphy. Tap them to write them again (with the pen sound).
export function WelcomeNames({
  bride,
  groom,
  replay,
}: {
  bride: string;
  groom: string;
  replay: string;
}) {
  const [take, setTake] = useState(0);

  const rewrite = () => {
    setTake((n) => n + 1);
    playSound("pen");
  };

  return (
    <h1 className="w-names">
      <button
        type="button"
        className="w-names-btn"
        onClick={rewrite}
        aria-label={`${bride} and ${groom}. ${replay}`}
      >
        <span key={`g${take}`} className="w-name w-name-1" aria-hidden="true">
          {bride}
        </span>
        <GoldAmpersand />
        <span key={`b${take}`} className="w-name w-name-2" aria-hidden="true">
          {groom}
        </span>
      </button>
    </h1>
  );
}
