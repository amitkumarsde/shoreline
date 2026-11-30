"use client";

import { Check, ChevronRight } from "lucide-react";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  MotionConfig,
  m,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import blossom from "@/assets/card_blossom_left.webp";
import { FitName } from "@/components/ui/FitName";
import { ShellMark } from "@/components/ui/Ornament";
import { sessionRead, sessionRemove, sessionWrite } from "@/lib/session";
import { playSound } from "@/lib/sound";
import { BottleSvg } from "./BottleSvg";

type Labels = {
  dear: string;
  yes: string;
  no: string;
  hint: string;
  deadline: string;
  success: string;
  declined: string;
};
// how long each part of the reply takes, in ms: the bottle's movement uses the very same numbers
const ROLL_MS = 1800;
const THROW_MS = 1500;
const SINK_MS = 2700;

type Phase = "write" | "roll" | "throw" | "sink" | "done";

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
  const [phase, setPhase] = useState<Phase>("write");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    try {
      const saved = sessionRead("shoreline-rsvp");
      if (saved) {
        const parsed = JSON.parse(saved) as {
          choice?: boolean;
        };
        if (parsed.choice === true) {
          setChoice(true);
          setPhase("done");
        }
      }
    } catch {
      // Ignore storage errors in private browsing.
    }
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const choose = (yes: boolean) => {
    if (choice !== null) return;
    setChoice(yes);
    sessionWrite("shoreline-rsvp", JSON.stringify({ choice: yes }));
    const fast = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = (ms: number, fn: () => void) =>
      timers.current.push(window.setTimeout(fn, ms));
    at(fast ? 80 : 900, () => {
      setPhase("roll");
      playSound("page");
    });
    at(fast ? 160 : ROLL_MS, () => {
      setPhase("throw");
      playSound("whoosh");
    });
    at(fast ? 220 : ROLL_MS + THROW_MS, () => {
      setPhase("sink");
      playSound("splash");
    });
    at(fast ? 260 : ROLL_MS + THROW_MS + SINK_MS, () => setPhase("done"));
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    sessionRemove("shoreline-rsvp");
    setChoice(null);
    setPhase("write");
  };

  const acceptBtn = () => (
    <button
      type="button"
      className="r-accept"
      onClick={() => choose(true)}
      disabled={choice !== null}
    >
      <Check aria-hidden="true" />
      <span>Accept</span>
      <ChevronRight aria-hidden="true" />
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
                <span className="ornate-shape" aria-hidden="true">
                  <span className="ornate-card" />
                  <span className="ornate-bump" />
                </span>
                <Image
                  src={blossom}
                  alt=""
                  className="r-blossom r-blossom-l"
                  sizes="30vw"
                />
                <Image
                  src={blossom}
                  alt=""
                  className="r-blossom r-blossom-r"
                  sizes="30vw"
                />
                <ShellMark className="ornate-crest" />
                <p className="r-deadline">
                  {t.deadline} {p.deadline}
                </p>
                <FitName
                  as="p"
                  className="r-dear"
                  text={`${t.dear}, ${p.guestName}`}
                />
                <div className="r-lines">{acceptBtn()}</div>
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
                <ShellMark className="ornate-seal" />
              </m.div>
            ) : phase === "done" ? (
              <m.div
                key="done"
                className="r-done r-pass"
                role="status"
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <span className="ornate-shape" aria-hidden="true">
                  <span className="ornate-card" />
                  <span className="ornate-bump" />
                </span>
                <Image
                  src={blossom}
                  alt=""
                  className="r-blossom r-blossom-l"
                  sizes="30vw"
                />
                <Image
                  src={blossom}
                  alt=""
                  className="r-blossom r-blossom-r"
                  sizes="30vw"
                />
                <ShellMark className="ornate-crest" />
                <span className="r-done-mark" aria-hidden="true">
                  ❦
                </span>
                <p className="r-pass-kicker">{p.couple}</p>
                <p className="r-pass-msg">{t.success}</p>
                <p className="r-pass-meta">{p.guestName}</p>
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
            ) : (
              <m.div
                key="sea"
                className="r-sea"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <m.div
                  className="r-bottle"
                  initial={{
                    x: -50,
                    y: -120,
                    scale: 1,
                    rotate: -6,
                    opacity: 1,
                  }}
                  animate={
                    phase === "throw"
                      ? {
                          // thrown from the left in an arc, tumbling, smaller as it goes away from us
                          x: [-50, -18, 0],
                          y: [-120, -215, -14],
                          scale: [1, 0.8, 0.5],
                          rotate: [-6, -60, -100],
                          opacity: 1,
                        }
                      : {
                          // disappear quickly right as it touches the water surface, not visible under water
                          x: 0,
                          y: [-14, -4],
                          scale: [0.5, 0.42],
                          rotate: [-100, -110],
                          opacity: [1, 0],
                        }
                  }
                  transition={
                    phase === "throw"
                      ? {
                          // the same time as the throw phase, rising fast then falling into the water at speed
                          duration: THROW_MS / 1000,
                          ease: ["easeOut", "easeIn"],
                          times: [0, 0.45, 1],
                        }
                      : {
                          duration: 0.28,
                          ease: "easeOut",
                          opacity: { duration: 0.24, ease: "easeOut" },
                        }
                  }
                >
                  <BottleSvg />
                </m.div>
                {phase === "sink" && (
                  <>
                    <span className="r-ring" aria-hidden="true" />
                    <span className="r-ring r-ring-2" aria-hidden="true" />
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <span
                        key={i}
                        className="r-drop"
                        style={
                          {
                            "--dx": `${(i - 2.5) * 0.55}rem`,
                            "--dy": `${-1.6 - (i % 3) * 0.5}rem`,
                          } as React.CSSProperties
                        }
                        aria-hidden="true"
                      />
                    ))}
                    <span className="r-bubble r-bubble-1" aria-hidden="true" />
                    <span className="r-bubble r-bubble-2" aria-hidden="true" />
                    <span className="r-bubble r-bubble-3" aria-hidden="true" />
                  </>
                )}
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
