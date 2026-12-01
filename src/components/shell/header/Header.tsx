"use client";

import { templateData } from "@content/template-data";
import { useEffect, useMemo, useRef, useState } from "react";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { getScreen } from "@/lib/screen";
import { playSound } from "@/lib/sound";
import { type ChapterItem, Menu } from "./Menu";

const CHAPTER_IDS = [
  "top",
  "story",
  "family",
  "countdown",
  "celebrations",
  "venue",
  "wishes",
  "moments",
  "rsvp",
  "contacts",
  "closing",
] as const;

/** Whisper-quiet floating pearl compass that opens the invitation's chapter index. */
export function Header() {
  const [open, setOpen] = useState(false);
  const ringRef = useRef<SVGCircleElement>(null);
  const activeId = useScrollSpy(CHAPTER_IDS);

  const chapters: readonly ChapterItem[] = useMemo(() => {
    const l = templateData.labels;
    return [
      { id: "top", label: l.welcome.day },
      { id: "story", label: l.story.eyebrow },
      { id: "family", label: l.family.eyebrow },
      { id: "countdown", label: l.countdown.days },
      { id: "celebrations", label: l.celebrations.eyebrow },
      { id: "venue", label: l.venue.eyebrow },
      { id: "wishes", label: l.wishes.eyebrow },
      { id: "moments", label: l.moments.eyebrow },
      { id: "rsvp", label: l.rsvp.eyebrow },
      { id: "contacts", label: l.contacts.eyebrow },
      { id: "closing", label: l.closing.eyebrow },
    ];
  }, []);

  useEffect(() => {
    const screen = getScreen();
    const ring = ringRef.current;
    if (!screen || !ring) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const max = screen.scrollHeight - screen.clientHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, screen.scrollTop / max)) : 0;
      ring.style.strokeDashoffset = String(1 - p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    screen.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      screen.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const toggle = () => {
    playSound("tap");
    setOpen((prev) => !prev);
  };

  return (
    <>
      <button
        type="button"
        className="fx-compass"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="chapters-drawer"
        aria-label={open ? templateData.nav.close : templateData.nav.menu}
      >
        <svg viewBox="0 0 36 36" aria-hidden="true">
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="rgb(184 146 74 / 0.28)"
            strokeWidth="1"
          />
          <circle
            ref={ringRef}
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1.25"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
            transform="rotate(-90 18 18)"
          />
        </svg>
        <span className="fx-compass-pearl" aria-hidden="true" />
      </button>
      <Menu
        open={open}
        chapters={chapters}
        activeId={activeId}
        closeLabel={templateData.nav.close}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
