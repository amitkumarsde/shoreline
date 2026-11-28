"use client";

import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { CalendarPlus } from "lucide-react";
import { CloudBank } from "@/components/shell/effects/Clouds";
import { OffscreenPause } from "@/components/shell/effects/OffscreenPause";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useCountdown } from "@/hooks/useCountdown";
import { saveToCalendar } from "@/lib/calendar";
import { formatLongDate } from "@/lib/dates";
import { playSound } from "@/lib/sound";
import { Clock } from "./Clock";
import { CountdownUnit } from "./CountdownUnit";
import { Hourglass } from "./Hourglass";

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
      <CloudBank className="c-cloud" />
      <CloudBank anchor="bottom" reverse className="c-cloud" />
      <SectionTitle
        id="countdown-title"
        eyebrow={t.eyebrow}
        title={done ? t.arrived : t.title}
      />
      <div className="c-body" data-reveal>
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
