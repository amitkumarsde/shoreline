"use client";

import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { CalendarPlus } from "lucide-react";
import Image from "next/image";
import flowersLeft from "@/assets/hourglass_flowers_left.webp";
import flowersRight from "@/assets/hourglass_flowers_right.webp";
import { SeaBackdrop } from "@/components/ui/SeaBackdrop";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useCountdown } from "@/hooks/useCountdown";
import { saveToCalendar } from "@/lib/calendar";
import { formatLongDate } from "@/lib/dates";
import { playSound } from "@/lib/sound";
import { CountdownUnit } from "./CountdownUnit";
import { Hourglass } from "./Hourglass";
import { SandSound } from "./SandSound";

// Section 4: a glass hourglass on a marble plinth by the sea. The days left sit in its upper glass; the hours,
// minutes and seconds in its lower glass. Below it, the month of the wedding and a save-the-date button.
const SAND_DAYS = 80;

export function Countdown() {
  const t = templateData.labels.countdown;
  const { bride, groom, wedding } = userData;
  const left = useCountdown(wedding.countdownTarget);
  const done = left?.done ?? false;
  // the sand runs over the last 80 days; before that it rests (top 80%, bottom 20%) and only the stream is seen falling
  const daysLeft = left
    ? left.days + left.hours / 24 + left.minutes / 1440 + left.seconds / 86400
    : SAND_DAYS;
  const progress = 1 - Math.min(daysLeft, SAND_DAYS) / SAND_DAYS;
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
      <SeaBackdrop />
      <SectionTitle
        id="countdown-title"
        eyebrow={t.eyebrow}
        title={done ? t.arrived : t.title}
      />
      <div className="c-plaque">
        <span className="c-plaque-date">
          {formatLongDate(wedding.date, wedding.timeZone)}
        </span>
        <span className="c-plaque-rule" aria-hidden="true" />
        <button type="button" className="c-plaque-btn" onClick={saveWedding}>
          <CalendarPlus aria-hidden="true" />
          <span>{t.saveDate}</span>
        </button>
      </div>
      <div className="c-body" data-reveal>
        <Hourglass done={done} progress={progress}>
          <div className="c-days">
            <CountdownUnit
              value={left?.days ?? 0}
              label={t.days}
              digits={left && left.days > 99 ? 3 : 2}
            />
          </div>
          <div className="c-hms">
            <CountdownUnit value={left?.hours ?? 0} label={t.hours} />
            <span className="c-sep" aria-hidden="true" />
            <CountdownUnit value={left?.minutes ?? 0} label={t.minutes} />
            <span className="c-sep" aria-hidden="true" />
            <CountdownUnit value={left?.seconds ?? 0} label={t.seconds} />
          </div>
          <Image
            src={flowersLeft}
            alt=""
            className="c-flowers c-flowers-l"
            sizes="40vw"
          />
          <Image
            src={flowersRight}
            alt=""
            className="c-flowers c-flowers-r"
            sizes="30vw"
          />
        </Hourglass>
      </div>
      <SandSound target="countdown" />
      {left && (
        <p className="sr-only">
          {left.days} {t.days}, {left.hours} {t.hours}, {left.minutes}{" "}
          {t.minutes}
        </p>
      )}
    </section>
  );
}
