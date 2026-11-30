"use client";

import { CalendarDays, CalendarPlus, Clock, MapPin } from "lucide-react";
import { useState } from "react";
import { FitName } from "@/components/ui/FitName";
import { ShellMark } from "@/components/ui/Ornament";
import { saveToCalendar } from "@/lib/calendar";
import { formatEventDay, formatTimeRange } from "@/lib/dates";
import { mapsUrl } from "@/lib/links";
import { playSound } from "@/lib/sound";

export type EventInfo = {
  id: string;
  name: string;
  start: string;
  end: string;
  venue: { name: string; area: string; address: string; mapsQuery: string };
  dress: { text: string; swatches: string[] };
};

type Labels = { dress: string; addToCalendar: string };

// One celebration on a cream card: name, day, time, place (a link to the map), what to wear, and a calendar button.
export function EventDetails({
  e,
  t,
  timeZone,
  couple,
}: {
  e: EventInfo;
  t: Labels;
  timeZone: string;
  couple: string;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const save = () => {
    playSound("tap");
    saveToCalendar({
      id: e.id,
      title: `${e.name} · ${couple}`,
      start: e.start,
      end: e.end,
      location: `${e.venue.area}, ${e.venue.name}, ${e.venue.address}`,
      details: `${t.dress}: ${e.dress.text}`,
    });
  };
  return (
    <div className="e-details">
      <span className="ornate-shape" aria-hidden="true">
        <span className="ornate-card" />
        <span className="ornate-bump" />
      </span>
      <ShellMark className="ornate-crest" />
      <FitName as="h3" className="e-name" text={e.name} />
      <p className="e-line-item e-day">
        <CalendarDays aria-hidden="true" />
        <span>{formatEventDay(e.start, timeZone)}</span>
      </p>
      <p className="e-line-item e-time">
        <Clock aria-hidden="true" />
        <span>{formatTimeRange(e.start, e.end, timeZone)}</span>
      </p>
      <span className="e-rule" aria-hidden="true">
        <i />
      </span>
      <a
        className="e-line-item e-place"
        href={mapsUrl(e.venue.mapsQuery)}
        target="_blank"
        rel="noreferrer"
        onClick={() => playSound("tap")}
      >
        <MapPin aria-hidden="true" />
        <span>
          {e.venue.area} · {e.venue.name}
        </span>
      </a>
      <span className="e-rule" aria-hidden="true">
        <i />
      </span>
      <div className="e-dress">
        <span className="e-dress-label">{t.dress}</span>
        <span className="e-swatches">
          {e.dress.swatches.map((c) => (
            <button
              key={c}
              type="button"
              className={`e-swatch-btn${picked === c ? " is-picked" : ""}`}
              style={{ background: c }}
              aria-label={`Dress colour ${c}`}
              aria-pressed={picked === c}
              onClick={() => {
                playSound("tap");
                setPicked((prev) => (prev === c ? null : c));
              }}
            />
          ))}
        </span>
        <span className="e-dress-text">{e.dress.text}</span>
      </div>
      <button
        type="button"
        className="e-save"
        onClick={save}
        aria-label={t.addToCalendar}
      >
        <CalendarPlus aria-hidden="true" />
      </button>
      <ShellMark className="ornate-seal" />
    </div>
  );
}
