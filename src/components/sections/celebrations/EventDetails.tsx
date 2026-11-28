"use client";

import { CalendarPlus, Navigation } from "lucide-react";
import { useState } from "react";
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

type Labels = { dress: string; addToCalendar: string; directions: string };

// One celebration: name, day, time, place, what to wear, and two icons (save to calendar, directions).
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
      <h3 className="e-name">{e.name}</h3>
      <p className="e-day">{formatEventDay(e.start, timeZone)}</p>
      <p className="e-time">{formatTimeRange(e.start, e.end, timeZone)}</p>
      <p className="e-place">
        {e.venue.area} · {e.venue.name}
      </p>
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
      <div className="e-icons">
        <button
          type="button"
          className="e-pill"
          onClick={save}
          aria-label={t.addToCalendar}
        >
          <CalendarPlus aria-hidden="true" />
          <span>{t.addToCalendar}</span>
        </button>
        <a
          className="e-pill"
          href={mapsUrl(e.venue.mapsQuery)}
          target="_blank"
          rel="noreferrer"
          onClick={() => playSound("tap")}
          aria-label={t.directions}
        >
          <Navigation aria-hidden="true" />
          <span>{t.directions}</span>
        </a>
      </div>
    </div>
  );
}
