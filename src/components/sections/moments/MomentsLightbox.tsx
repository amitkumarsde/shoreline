"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getScreen } from "@/lib/screen";
import { type Moment, TONES } from "./MomentsGrid";

// Full-screen viewer inside the phone: swipe, arrows or keys to move; Escape or the cross to close.
export function MomentsLightbox(p: {
  moments: Moment[];
  start: number;
  t: { close: string; next: string; previous: string };
  onClose: () => void;
}) {
  const [at, setAt] = useState(p.start);
  const startX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = p.moments.length;
  const go = (step: number) => setAt((i) => (i + step + n) % n);
  const { onClose } = p;

  useEffect(() => {
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setAt((i) => (i + 1) % n);
      if (e.key === "ArrowLeft") setAt((i) => (i - 1 + n) % n);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [n, onClose]);

  const screen = getScreen();
  if (!screen) return null;
  const m = p.moments[at];
  return createPortal(
    <div
      className="mo-box"
      role="dialog"
      aria-modal="true"
      aria-label={m.alt}
      onPointerDown={(e) => {
        startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
    >
      <figure className="mo-big">
        <span
          className="mo-photo"
          style={{ background: TONES[at % TONES.length] }}
        />
        <figcaption>{m.alt}</figcaption>
      </figure>
      <div className="mo-bar">
        <button
          type="button"
          className="s-arrow"
          onClick={() => go(-1)}
          aria-label={p.t.previous}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <span className="e-count">
          {at + 1} / {n}
        </span>
        <button
          type="button"
          className="s-arrow"
          onClick={() => go(1)}
          aria-label={p.t.next}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <button
        type="button"
        className="s-arrow mo-close"
        onClick={onClose}
        aria-label={p.t.close}
        ref={closeRef}
      >
        <X aria-hidden="true" />
      </button>
    </div>,
    screen,
  );
}
