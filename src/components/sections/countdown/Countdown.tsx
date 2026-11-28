"use client";

import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { CalendarPlus } from "lucide-react";
import { OffscreenPause } from "@/components/shell/effects/OffscreenPause";
import { PearlDivider } from "@/components/ui/Ornament";
import { useCountdown } from "@/hooks/useCountdown";
import { saveToCalendar } from "@/lib/calendar";
import { formatLongDate } from "@/lib/dates";
import { playSound } from "@/lib/sound";
import { Clock } from "./Clock";
import { CountdownUnit } from "./CountdownUnit";
import { Hourglass } from "./Hourglass";

// Clouds: those near the top drift right to left, those near the bottom left to right.
// Small, pale ones are slower and look further away; big ones are nearer.
const CLOUDS = [
  { id: "t1", way: "rtl", edge: 11, w: 66, h: 7, o: 1, dur: 70, delay: 20 },
  { id: "t2", way: "rtl", edge: 19, w: 46, h: 5, o: 0.75, dur: 95, delay: 62 },
  { id: "t3", way: "rtl", edge: 25, w: 58, h: 6, o: 0.85, dur: 82, delay: 40 },
  { id: "t4", way: "rtl", edge: 14, w: 34, h: 4, o: 0.6, dur: 118, delay: 90 },
  {
    id: "t5",
    way: "rtl",
    edge: 29,
    w: 40,
    h: 4.5,
    o: 0.6,
    dur: 105,
    delay: 15,
  },
  // these two sit exactly on the border with Family (half above it, half below), each one a single cloud
  {
    id: "t6",
    way: "rtl",
    edge: -3.25,
    w: 62,
    h: 6.5,
    o: 0.95,
    dur: 85,
    delay: 45,
  },
  { id: "t7", way: "rtl", edge: -2.5, w: 44, h: 5, o: 0.8, dur: 100, delay: 8 },
  { id: "b1", way: "ltr", edge: 9, w: 70, h: 7, o: 1, dur: 80, delay: 30 },
  { id: "b2", way: "ltr", edge: 3, w: 48, h: 5, o: 0.75, dur: 105, delay: 75 },
  { id: "b3", way: "ltr", edge: 16, w: 56, h: 6, o: 0.8, dur: 90, delay: 50 },
  { id: "b4", way: "ltr", edge: 6, w: 36, h: 4, o: 0.6, dur: 125, delay: 100 },
  {
    id: "b5",
    way: "ltr",
    edge: 21,
    w: 42,
    h: 4.5,
    o: 0.6,
    dur: 112,
    delay: 20,
  },
] as const;

// Section 4: a large glass hourglass is the backdrop; its sand follows the days left. The days roll in
// its upper glass; a clear-glass clock at the waist shows the hours, minutes and seconds left, hands moving anticlockwise.
export function Countdown() {
  const t = templateData.labels.countdown;
  const { bride, groom, wedding } = userData;
  const left = useCountdown(wedding.countdownTarget);
  const done = left?.done ?? false;
  const total = left
    ? ((left.days * 24 + left.hours) * 60 + left.minutes) * 60 + left.seconds
    : null;
  const saveWedding = () => {
    playSound("tap");
    saveToCalendar({
      id: "wedding-day",
      title: `${bride.firstName} & ${groom.firstName} Wedding`,
      start: wedding.countdownTarget,
      end: wedding.countdownTarget,
      location: wedding.destination,
      details: `${bride.firstName} & ${groom.firstName} · ${wedding.place}`,
    });
  };

  return (
    <section
      id="countdown"
      className="countdown"
      aria-labelledby="countdown-title"
    >
      {CLOUDS.map((c) => (
        <span
          key={c.id}
          className={`c-cloud c-cloud-${c.way}`}
          aria-hidden="true"
          style={{
            [c.way === "rtl" ? "top" : "bottom"]: `${c.edge}cqh`,
            ["--w" as string]: `${c.w}cqw`,
            ["--h" as string]: `${c.h}cqh`,
            opacity: c.o,
            animationDuration: `${c.dur}s`,
            animationDelay: `-${c.delay}s`,
          }}
        />
      ))}
      <header className="c-head" data-reveal>
        <p className="c-eyebrow">{t.eyebrow}</p>
        <h2 id="countdown-title" className="c-title">
          {done ? t.arrived : t.title}
        </h2>
        <PearlDivider />
      </header>
      <div className="c-body" data-reveal>
        <svg className="c-astrolabe" viewBox="0 0 300 300" aria-hidden="true">
          <circle
            cx="150"
            cy="150"
            r="142"
            fill="none"
            stroke="#b8924a"
            strokeWidth="0.7"
            strokeDasharray="2 6"
          />
          <circle
            cx="150"
            cy="150"
            r="130"
            fill="none"
            stroke="#b8924a"
            strokeWidth="0.5"
            opacity="0.65"
          />
          <g className="c-astrolabe-inner">
            <circle
              cx="150"
              cy="150"
              r="116"
              fill="none"
              stroke="#8f6b2e"
              strokeWidth="0.6"
              strokeDasharray="8 10"
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="150"
                y1="14"
                x2="150"
                y2="24"
                stroke="#b8924a"
                strokeWidth="1"
                transform={`rotate(${deg} 150 150)`}
              />
            ))}
          </g>
        </svg>
        <Hourglass done={done}>
          <div className="c-days">
            <CountdownUnit
              value={left?.days ?? 0}
              label={t.days}
              digits={left && left.days > 99 ? 3 : 2}
            />
          </div>
          {total !== null && (
            <div className="c-clockwrap">
              <Clock totalSeconds={total} />
            </div>
          )}
          <div className="c-hms">
            <CountdownUnit value={left?.hours ?? 0} label={t.hours} />
            <span className="c-sep" aria-hidden="true" />
            <CountdownUnit value={left?.minutes ?? 0} label={t.minutes} />
            <span className="c-sep" aria-hidden="true" />
            <CountdownUnit value={left?.seconds ?? 0} label={t.seconds} />
          </div>
        </Hourglass>
      </div>
      <div className="c-plaque" data-reveal>
        <span className="c-plaque-date">
          {formatLongDate(wedding.date, wedding.timeZone)}
        </span>
        <button type="button" className="c-plaque-btn" onClick={saveWedding}>
          <CalendarPlus aria-hidden="true" />
          <span>Save Date</span>
        </button>
      </div>
      <OffscreenPause target="countdown" />
      {left && (
        <p className="sr-only">
          {left.days} {t.days}, {left.hours} {t.hours}, {left.minutes}{" "}
          {t.minutes}
        </p>
      )}
    </section>
  );
}
