"use client";

import { useState } from "react";
import { playSound } from "@/lib/sound";
import { MomentsLightbox } from "./MomentsLightbox";

export type Moment = { image: string; alt: string };
type Labels = { close: string; next: string; previous: string };

// Soft sea tones for each print until the couple's own photos are added.
export const TONES = [
  "linear-gradient(160deg, #cfe6ee, #8fc6d6 60%, #e9ddc6)",
  "linear-gradient(160deg, #f3e6d3, #d9c3a3 70%, #b9cfd6)",
  "linear-gradient(160deg, #dfeaf0, #a9c9d8 55%, #f1e8dc)",
  "linear-gradient(160deg, #eae0d0, #c9d8d4 60%, #92bccb)",
];

// Prints scattered in two columns, each gently tilted, no sideways scrolling; tap to open full screen.
export function MomentsGrid({ moments, t }: { moments: Moment[]; t: Labels }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="mo-collage">
        {moments.map((m, i) => (
          <li
            key={m.alt}
            data-reveal
            style={{ rotate: `${[-4, 3, 2.5, -3, -2, 4][i % 6]}deg` }}
          >
            <button
              type="button"
              className="mo-print"
              onClick={() => {
                playSound("tap");
                setOpen(i);
              }}
              aria-label={m.alt}
            >
              <span
                className="mo-photo"
                style={{ background: TONES[i % TONES.length] }}
              />
              <span className="mo-caption">{m.alt}</span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && (
        <MomentsLightbox
          moments={moments}
          start={open}
          t={t}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
