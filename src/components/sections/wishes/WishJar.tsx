"use client";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  MotionConfig,
  m,
} from "motion/react";
import { useEffect, useState } from "react";
import { playSound } from "@/lib/sound";
import { JarSvg } from "./JarSvg";
import { WishForm } from "./WishForm";

type Wish = { name: string; message: string };
type Labels = {
  tap: string;
  messagePlaceholder: string;
  send: string;
  empty: string;
  success: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

// A glass jar of rolled notes. Every few seconds (or on a tap) one note rises out and unrolls.
// A wish written below is rolled into the jar and rises first.
export function WishJar(p: {
  wishes: Wish[];
  t: Labels;
  guestName: string;
  phone: string;
  couple: string;
}) {
  const [list, setList] = useState(p.wishes);
  const [at, setAt] = useState(0);

  useEffect(() => {
    if (list.length < 2) return;
    const id = setInterval(() => setAt((n) => (n + 1) % list.length), 7000);
    return () => clearInterval(id);
  }, [list.length]);

  const next = () => {
    if (list.length < 2) return;
    playSound("page");
    setAt((n) => (n + 1) % list.length);
  };

  const add = (message: string) => {
    setList((l) => [{ name: p.guestName, message }, ...l]);
    setAt(0);
  };

  const wish = list[at];

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className="wi-jar">
          <div className="wi-stage" aria-live="polite">
            <AnimatePresence mode="wait">
              {wish ? (
                <m.figure
                  key={`${at}-${wish.message}`}
                  className="wi-note"
                  initial={{ y: 150, scaleY: 0.08, opacity: 0 }}
                  animate={{
                    y: [150, 0, 0],
                    scaleY: [0.08, 0.08, 1],
                    opacity: [0, 1, 1],
                  }}
                  exit={{
                    y: [0, 0, 150],
                    scaleY: [1, 0.08, 0.08],
                    opacity: [1, 1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    times: [0, 0.45, 1],
                    ease: EASE,
                  }}
                >
                  <m.div
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: 1,
                      transition: { delay: 1.1, duration: 0.5 },
                    }}
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  >
                    <blockquote>“{wish.message}”</blockquote>
                    <figcaption>— {wish.name}</figcaption>
                  </m.div>
                </m.figure>
              ) : (
                <p className="wi-empty">{p.t.empty}</p>
              )}
            </AnimatePresence>
          </div>
          <button
            type="button"
            className="wi-jar-btn"
            onClick={next}
            aria-label={p.t.tap}
          >
            <JarSvg />
          </button>
          {list.length > 1 && <p className="wi-tap">{p.t.tap}</p>}
        </div>
        <WishForm
          t={p.t}
          guestName={p.guestName}
          phone={p.phone}
          couple={p.couple}
          onSent={add}
        />
      </MotionConfig>
    </LazyMotion>
  );
}
