"use client";

import { useEffect, useRef, useState } from "react";
import { playPearl } from "@/lib/sound";
import { EventDetails, type EventInfo } from "./EventDetails";

type Labels = { dress: string; addToCalendar: string; directions: string };

// The straight line at the bottom: a 300-wide box, with the first and last events at its two ends.
// The pearl's spot is set in CSS from --p, which runs from 0 (first event) to 1 (last event) as the guest swipes.
const X0 = 24;
const X_SPAN = 252;
const dotLeft = (p: number) => `${((X0 + X_SPAN * p) / 300) * 100}%`;

/** The most colourful of an event’s dress colours, so a white or cream first swatch does not make the glow vanish. */
function tint(swatches: string[]) {
  const chroma = (hex: string) => {
    const v = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
    return Math.max(...v) - Math.min(...v);
  };
  return swatches.reduce(
    (best, c) => (chroma(c) > chroma(best) ? c : best),
    swatches[0],
  );
}

// One celebration at a time, swiped sideways. Behind it, a soft glow in that celebration's own colour fades from one
// celebration to the next as you swipe. At the bottom a pearl slides along a straight line, with a dot for each event
// (tap one to go to it).
export function EventsCarousel({
  events,
  t,
  timeZone,
  couple,
}: {
  events: EventInfo[];
  t: Labels;
  timeZone: string;
  couple: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const glows = useRef<(HTMLSpanElement | null)[]>([]);
  const slides = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const shown = useRef(true);
  const n = events.length;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
      line.current?.style.setProperty("--p", p.toFixed(4));
      const at = p * (n - 1);
      glows.current.forEach((g, i) => {
        if (g) g.style.opacity = String(Math.max(0, 1 - Math.abs(at - i)));
      });
      slides.current.forEach((s, i) => {
        if (!s) return;
        const dist = Math.min(1, Math.abs(at - i));
        s.style.transform = `scale(${(1 - dist * 0.06).toFixed(4)})`;
        s.style.opacity = String((1 - dist * 0.25).toFixed(4));
      });
      setActive(Math.round(at));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [n]);

  // the pearl sound each time the item on screen changes (not when it first appears)
  useEffect(() => {
    if (shown.current) {
      shown.current = false;
      return;
    }
    playPearl();
  }, [active]);

  const go = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <>
      <div className="e-glows" aria-hidden="true">
        {events.map((e, i) => (
          <span
            key={e.id}
            ref={(el) => {
              glows.current[i] = el;
            }}
            className="e-glow"
            style={{
              background: `radial-gradient(closest-side, color-mix(in srgb, ${tint(e.dress.swatches)} 34%, transparent), transparent)`,
              opacity: i === 0 ? 1 : 0,
            }}
          />
        ))}
      </div>
      <ul
        ref={track}
        className="e-track"
        tabIndex={0}
        aria-label="Wedding celebrations"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(Math.min(n - 1, active + 1));
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(Math.max(0, active - 1));
          }
        }}
      >
        {events.map((e, i) => (
          <li
            key={e.id}
            ref={(el) => {
              slides.current[i] = el;
            }}
            className="e-item"
          >
            <EventDetails e={e} t={t} timeZone={timeZone} couple={couple} />
          </li>
        ))}
      </ul>
      {n > 1 && (
        <div ref={line} className="e-line">
          <svg
            viewBox="0 0 300 20"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={`M${X0} 10H${X0 + X_SPAN}`} />
          </svg>
          {events.map((e, i) => (
            <button
              key={e.id}
              type="button"
              className={`e-dot${i === active ? " is-on" : ""}`}
              style={{ left: dotLeft(i / (n - 1)) }}
              aria-label={e.name}
              onClick={() => go(i)}
            />
          ))}
          <span className="e-pearl" aria-hidden="true" data-pearl />
        </div>
      )}
    </>
  );
}
