"use client";

import moment1 from "@content/images/moment/1.webp";
import moment2 from "@content/images/moment/2.webp";
import moment3 from "@content/images/moment/3.webp";
import moment4 from "@content/images/moment/4.webp";
import moment5 from "@content/images/moment/5.webp";
import moment6 from "@content/images/moment/6.webp";
import { ChevronRight, Images } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getScreen } from "@/lib/screen";
import { playSound } from "@/lib/sound";
import { MomentsLightbox } from "./MomentsLightbox";

export type Moment = { image: string; alt: string };
type Labels = {
  close: string;
  next: string;
  previous: string;
  viewMore: string;
};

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

const SLOTS = 4;
const TURN_MS = 4200;
// each print leans a little, like prints laid on a table
const TILT = ["-5deg", "4deg", "4deg", "-4deg"];

type Slot = { faces: [number, number]; side: 0 | 1 };

// Four prints in a 2 x 2 board. Every few seconds one diagonal pair turns over to a new photo, then the other
// diagonal, in turn: top-left with bottom-right, then top-right with bottom-left. With no spare photos the two
// prints of a pair simply swap. The button below opens every photo full screen.
// the picture a slot shows now
const shown = (s: Slot) => s.faces[s.side];

export function MomentsGrid({ moments, t }: { moments: Moment[]; t: Labels }) {
  const n = moments.length;
  const [open, setOpen] = useState<number | null>(null);
  const [slots, setSlots] = useState<Slot[]>(() =>
    Array.from({ length: SLOTS }, (_, i) => ({
      faces: [i % n, i % n] as [number, number],
      side: 0,
    })),
  );
  const board = useRef<HTMLDivElement>(null);
  const step = useRef(0);
  const spare = useRef(0);

  // turn one diagonal pair at a time while the board is on screen
  useEffect(() => {
    const el = board.current;
    if (!el) return;
    let visible = false;
    let timer = 0;
    const turn = () => {
      if (!visible || document.hidden) return;
      playSound("turn");
      const pair = step.current % 2 === 0 ? [0, 3] : [1, 2];
      step.current += 1;
      setSlots((cur) => {
        const now = cur.map(shown);
        const free = Array.from({ length: n }, (_, i) => i).filter(
          (i) => !now.includes(i),
        );
        let next: number[];
        if (free.length >= 2) {
          next = [
            free[spare.current % free.length],
            free[(spare.current + 1) % free.length],
          ];
          spare.current += 2;
        } else {
          next = [now[pair[1]], now[pair[0]]];
        }
        return cur.map((s, i) => {
          const k = pair.indexOf(i);
          if (k < 0) return s;
          const side = (1 - s.side) as 0 | 1;
          const faces: [number, number] = [...s.faces];
          faces[side] = next[k];
          return { faces, side };
        });
      });
    };
    const start = () => {
      window.clearInterval(timer);
      if (visible) timer = window.setInterval(turn, TURN_MS);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        start();
      },
      { root: getScreen(), threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      window.clearInterval(timer);
      io.disconnect();
    };
  }, [n]);

  return (
    <>
      <div className="mo-stack">
        <div ref={board} className="mo-board" data-reveal>
          {slots.map((s, i) => (
            <button
              // biome-ignore lint/suspicious/noArrayIndexKey: the four positions never change
              key={i}
              type="button"
              className="mo-slot"
              style={{ ["--tilt" as string]: TILT[i] }}
              aria-label={moments[shown(s)]?.alt}
              onClick={() => {
                playSound("tap");
                setOpen(shown(s));
              }}
            >
              <span className={`mo-flip${s.side ? " is-flipped" : ""}`}>
                <span className="mo-face">
                  <MomentPlate index={s.faces[0]} />
                </span>
                <span className="mo-face mo-face-back">
                  <MomentPlate index={s.faces[1]} />
                </span>
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="mo-more"
          onClick={() => {
            playSound("tap");
            setOpen(0);
          }}
        >
          <Images aria-hidden="true" />
          <span>{t.viewMore}</span>
          <ChevronRight aria-hidden="true" />
        </button>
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
