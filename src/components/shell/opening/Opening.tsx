"use client";

import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { useEffect, useState } from "react";
import { playSound, setSound } from "@/lib/sound";

// The first screen: who it is for, the couple, and one tap to open. The tap also starts the sound,
// and Welcome's names only start writing once it is open.
export function Opening({ guestName }: { guestName?: string }) {
  const [state, setState] = useState<"shut" | "opening" | "gone">("shut");
  const t = templateData.opening;
  const { bride, groom } = userData;

  useEffect(() => {
    document.documentElement.classList.toggle("is-shut", state === "shut");
    document.documentElement.classList.toggle("is-open", state !== "shut");
  }, [state]);

  if (state === "gone") return null;

  const open = () => {
    setSound(true);
    playSound("whoosh");
    setState("opening");
    setTimeout(() => setState("gone"), 1100);
  };

  return (
    <div
      className={`op${state === "opening" ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="op-title"
    >
      <div className="op-inner">
        {guestName && (
          <>
            <p className="op-for">{t.specialFor}</p>
            <p className="op-guest">{guestName}</p>
          </>
        )}
        <span className="op-rule" aria-hidden="true" />
        <h1 id="op-title" className="op-names">
          {bride.firstName}
          <span className="op-amp"> &amp; </span>
          {groom.firstName}
        </h1>
        <p className="op-heading">{t.heading}</p>
        <button type="button" className="e-btn op-open" onClick={open}>
          {t.openButton}
        </button>
        <p className="op-hint">{t.hint}</p>
      </div>
    </div>
  );
}
