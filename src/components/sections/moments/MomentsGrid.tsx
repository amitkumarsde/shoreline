"use client";

import moment1 from "@content/images/moment/1.png";
import moment2 from "@content/images/moment/2.png";
import moment3 from "@content/images/moment/3.png";
import moment4 from "@content/images/moment/4.png";
import moment5 from "@content/images/moment/5.png";
import moment6 from "@content/images/moment/6.png";
import Image from "next/image";
import { useRef, useState } from "react";
import { playSound } from "@/lib/sound";
import { MomentsLightbox } from "./MomentsLightbox";

export type Moment = { image: string; alt: string };
type Labels = { close: string; next: string; previous: string };

const PHOTOS = [moment1, moment2, moment3, moment4, moment5, moment6];

// Soft sea tones for each print until the couple's own photos are added.
export const TONES = [
  "linear-gradient(160deg, #d7ecf4, #95c8d8 60%, #efe2ca)",
  "linear-gradient(160deg, #f6e7d4, #dec5a4 70%, #bfd4dc)",
  "linear-gradient(160deg, #e1ecf2, #accbd9 55%, #f4ebe0)",
  "linear-gradient(160deg, #ede2d1, #cbd9d5 60%, #98c0cf)",
];

// Fine-art shoreline & Varanasi-inspired gold line engravings for each keepsake plate.
export function MomentPlate({
  index,
  sizes = "(min-width: 600px) 180px, 42vw",
}: {
  index: number;
  sizes?: string;
}) {
  const photo = PHOTOS[index];
  if (photo) {
    return (
      <span
        className="mo-photo"
        style={{ background: TONES[index % TONES.length] }}
      >
        <Image src={photo} alt="" fill sizes={sizes} className="mo-img" />
      </span>
    );
  }
  const num = String(index + 1).padStart(2, "0");
  return (
    <span
      className="mo-photo"
      style={{ background: TONES[index % TONES.length] }}
    >
      <svg
        className="mo-art"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="7"
          y="7"
          width="106"
          height="106"
          stroke="#8f6b2e"
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />
        <circle
          cx="60"
          cy="48"
          r="22"
          stroke="#b8924a"
          strokeWidth="0.7"
          strokeDasharray="2 3"
          opacity="0.75"
        />
        {index % 3 === 0 && (
          <path
            d="M22 80 Q41 72 60 80 T98 80 M30 90 Q45 84 60 90 T90 90"
            stroke="#17364f"
            strokeWidth="0.85"
            strokeOpacity="0.45"
          />
        )}
        {index % 3 === 1 && (
          <path
            d="M60 28 C67 40, 67 54, 60 64 C53 54, 53 40, 60 28 Z M42 62 C52 54, 68 54, 78 62"
            stroke="#8f6b2e"
            strokeWidth="0.9"
            strokeOpacity="0.65"
          />
        )}
        {index % 3 === 2 && (
          <path
            d="M34 82 C34 46, 86 46, 86 82 M46 82 L74 82"
            stroke="#8f6b2e"
            strokeWidth="0.9"
            strokeOpacity="0.6"
          />
        )}
        <text
          x="14"
          y="104"
          fill="#8f6b2e"
          fillOpacity="0.65"
          fontSize="7"
          letterSpacing="1.6"
        >
          {num}
        </text>
      </svg>
    </span>
  );
}

// Opposing dual-column kinetic gallery with touch-scrubbable drift.
export function MomentsGrid({ moments, t }: { moments: Moment[]; t: Labels }) {
  const [open, setOpen] = useState<number | null>(null);
  const drag = useRef<{ y: number; moved: boolean } | null>(null);
  const left = moments.map((m, i) => ({ m, i })).filter(({ i }) => i % 2 === 0);
  const right = moments
    .map((m, i) => ({ m, i }))
    .filter(({ i }) => i % 2 === 1);

  const renderColumn = (
    items: { m: Moment; i: number }[],
    dir: "up" | "down",
  ) => (
    <div
      className="mo-col"
      onPointerDown={(e) => {
        drag.current = { y: e.clientY, moved: false };
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        const dy = e.clientY - drag.current.y;
        if (Math.abs(dy) > 6) drag.current.moved = true;
        const clamped = Math.max(-72, Math.min(72, dy * 0.55));
        e.currentTarget.style.setProperty("--scrub-y", `${clamped}px`);
      }}
      onPointerUp={(e) => {
        e.currentTarget.style.setProperty("--scrub-y", "0px");
        window.setTimeout(() => {
          drag.current = null;
        }, 0);
      }}
      onPointerCancel={(e) => {
        e.currentTarget.style.setProperty("--scrub-y", "0px");
        drag.current = null;
      }}
    >
      <ul className={`mo-stream mo-stream-${dir}`}>
        {[...items, ...items].map(({ m, i }, idx) => (
          <li
            key={`${m.alt}-${idx}`}
            aria-hidden={idx >= items.length || undefined}
          >
            <button
              type="button"
              className="mo-print"
              tabIndex={idx >= items.length ? -1 : undefined}
              onClick={() => {
                if (drag.current?.moved) return;
                playSound("tap");
                setOpen(i);
              }}
              aria-label={m.alt}
            >
              <MomentPlate index={i} />
              <span className="mo-caption">{m.alt}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <div className="mo-marquee">
        {renderColumn(left, "up")}
        {renderColumn(right, "down")}
      </div>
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
