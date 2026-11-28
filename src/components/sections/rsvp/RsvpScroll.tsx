"use client";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  MotionConfig,
  m,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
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
  maxGuests: number;
  phone: string;
  couple: string;
}) {
  const { t } = p;
  const [choice, setChoice] = useState<boolean | null>(null);
  const [guests, setGuests] = useState(1);
  const [phase, setPhase] = useState<Phase>("write");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("shoreline-rsvp");
      if (saved) {
        const parsed = JSON.parse(saved) as {
          choice?: boolean;
          guests?: number;
        };
        if (typeof parsed.choice === "boolean") {
          setChoice(parsed.choice);
          setGuests(
            Math.max(1, Math.min(p.maxGuests, Number(parsed.guests) || 1)),
          );
          setPhase("done");
        }
      }
    } catch {
      // Ignore storage errors in private browsing.
    }
    return () => timers.current.forEach(clearTimeout);
  }, [p.maxGuests]);

  const choose = (yes: boolean) => {
    if (choice !== null) return;
    setChoice(yes);
    try {
      localStorage.setItem(
        "shoreline-rsvp",
        JSON.stringify({ choice: yes, guests }),
      );
    } catch {
      // Ignore storage errors.
    }
    playSound("pen");
    const fast = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = (ms: number, fn: () => void) =>
      timers.current.push(window.setTimeout(fn, ms));
    at(fast ? 80 : 1100, () => {
      setPhase("roll");
      playSound("page");
    });
    at(fast ? 160 : 2000, () => {
      setPhase("sail");
      playSound("whoosh");
    });
    at(fast ? 260 : 5400, () => setPhase("done"));
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    try {
      localStorage.removeItem("shoreline-rsvp");
    } catch {
      // Ignore storage errors.
    }
    setChoice(null);
    setPhase("write");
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
                {p.maxGuests > 1 && (
                  <div className="r-guests">
                    <span className="r-guests-label">Guests attending</span>
                    <div className="r-stepper">
                      <button
                        type="button"
                        aria-label="Decrease guests"
                        onClick={() => {
                          playSound("tap");
                          setGuests((n) => Math.max(1, n - 1));
                        }}
                        disabled={choice !== null || guests <= 1}
                      >
                        −
                      </button>
                      <span>{guests}</span>
                      <button
                        type="button"
                        aria-label="Increase guests"
                        onClick={() => {
                          playSound("tap");
                          setGuests((n) => Math.min(p.maxGuests, n + 1));
                        }}
                        disabled={choice !== null || guests >= p.maxGuests}
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}
                <div className="r-lines">
                  {line(true, t.yes)}
                  {line(false, t.no)}
                </div>
                {choice !== null && (
                  <m.span
                    className="r-wax"
                    aria-hidden="true"
                    initial={{ scale: 1.8, opacity: 0, rotate: -18 }}
                    animate={{ scale: 1, opacity: 1, rotate: -6 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    {p.couple.split("&")[0].trim()[0]}
                  </m.span>
                )}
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
                    key="bottle"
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
                    key="done"
                    className="r-done r-pass"
                    role="status"
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, ease: EASE }}
                  >
                    <span className="r-done-mark" aria-hidden="true">
                      ❦
                    </span>
                    <p className="r-pass-kicker">{p.couple}</p>
                    <p className="r-pass-msg">
                      {choice ? t.success : t.declined}
                    </p>
                    <p className="r-pass-meta">
                      {p.guestName}
                      {choice
                        ? ` · ${guests} ${guests === 1 ? "Guest" : "Guests"}`
                        : ""}
                    </p>
                    <button
                      type="button"
                      className="r-wa"
                      onClick={() => {
                        playSound("tap");
                        reset();
                      }}
                    >
                      Update response
                    </button>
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
