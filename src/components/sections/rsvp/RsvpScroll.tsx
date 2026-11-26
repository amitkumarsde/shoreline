"use client";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  MotionConfig,
  m,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { whatsappUrl } from "@/lib/links";
import { playSound } from "@/lib/sound";
import { BottleSvg } from "./BottleSvg";

type Labels = {
  dear: string;
  letter: string;
  yes: string;
  no: string;
  hint: string;
  deadline: string;
  success: string;
  declined: string;
};
type Phase = "write" | "roll" | "sail" | "done";

const EASE = [0.22, 1, 0.36, 1] as const;

// The reply is a letter on a scroll. Touching a line inks it; the scroll rolls up into a bottle
// and the bottle drifts away on the waves. The reply itself goes to the couple on WhatsApp.
export function RsvpScroll(p: {
  t: Labels;
  deadline: string;
  guestName: string;
  phone: string;
  couple: string;
}) {
  const { t } = p;
  const [choice, setChoice] = useState<boolean | null>(null);
  const [phase, setPhase] = useState<Phase>("write");
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const choose = (yes: boolean) => {
    if (choice !== null) return;
    setChoice(yes);
    playSound("pen");
    const text = `RSVP for ${p.couple}\n${p.guestName}: ${yes ? t.yes : t.no}`;
    window.open(whatsappUrl(p.phone, text), "_blank", "noopener");
    const at = (ms: number, fn: () => void) =>
      timers.current.push(window.setTimeout(fn, ms));
    at(1100, () => {
      setPhase("roll");
      playSound("page");
    });
    at(2000, () => {
      setPhase("sail");
      playSound("whoosh");
    });
    at(5400, () => setPhase("done"));
  };

  const line = (yes: boolean, label: string) => (
    <button
      type="button"
      className={`r-line${choice === yes ? " is-inked" : ""}${choice === !yes ? " is-faded" : ""}`}
      onClick={() => choose(yes)}
      disabled={choice !== null}
    >
      <span>{label}</span>
      <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
        <m.path
          d="M2 8c30-5 60 2 96-2s70-3 100 1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: choice === yes ? 1 : 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        />
      </svg>
    </button>
  );

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className="r-stage">
          <AnimatePresence mode="wait">
            {phase === "write" || phase === "roll" ? (
              <m.div
                key="scroll"
                className="r-scroll"
                animate={
                  phase === "roll"
                    ? { scaleY: 0.05, scaleX: 0.42, y: 60 }
                    : { scaleY: 1, scaleX: 1, y: 0 }
                }
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <p className="r-deadline">
                  {t.deadline} {p.deadline}
                </p>
                <p className="r-dear">
                  {t.dear} {p.guestName},
                </p>
                <p className="r-letter">{t.letter}</p>
                <div className="r-lines">
                  {line(true, t.yes)}
                  {line(false, t.no)}
                </div>
                <p className="r-hint">{t.hint}</p>
              </m.div>
            ) : (
              <m.div
                key="sea"
                className="r-sea"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                {phase === "sail" ? (
                  <m.div
                    className="r-bottle"
                    initial={{ x: "0%", y: 0, rotate: -6, scale: 0.8 }}
                    animate={{
                      x: ["0%", "0%", "260%"],
                      y: [0, -8, 0, -8, 0, -6],
                      rotate: [-6, 5, -4, 6, -3, 4],
                      scale: [0.8, 1, 1],
                    }}
                    transition={{ duration: 3.4, ease: "easeInOut" }}
                  >
                    <BottleSvg />
                  </m.div>
                ) : (
                  <m.div
                    className="r-done"
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: EASE }}
                  >
                    <span className="r-done-mark" aria-hidden="true">
                      ❦
                    </span>
                    <p>{choice ? t.success : t.declined}</p>
                  </m.div>
                )}
                <span className="r-waves" aria-hidden="true" />
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
