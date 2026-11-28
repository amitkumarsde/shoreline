"use client";

import { Car, Plane, TrainFront } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { playPearl } from "@/lib/sound";

type Route = { mode: string; name: string; note: string };

// The pearl line: the same straight line, dots and sliding pearl as the Celebrations section.
const X0 = 24;
const X_SPAN = 252;
const dotLeft = (p: number) => `${((X0 + X_SPAN * p) / 300) * 100}%`;

/** An icon for how you travel, so the routes can be told apart at a glance. */
function modeIcon(mode: string) {
  if (/fl|air|plane/i.test(mode)) return Plane;
  if (/train|rail/i.test(mode)) return TrainFront;
  return Car;
}

// "Getting there": one route at a time, swiped sideways. A pearl slides along a straight line at the bottom,
// with a dot for each route (tap one to go to it).
export function VenueTravel({
  routes,
  title,
}: {
  routes: Route[];
  title: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const shown = useRef(true);
  const n = routes.length;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
      line.current?.style.setProperty("--p", p.toFixed(4));
      setActive(Math.round(p * (n - 1)));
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
    <div className="v-travel-carousel">
      <p className="v-travel-title">{title}</p>
      <ul ref={track} className="v-travel-track">
        {routes.map((r) => {
          const Icon = modeIcon(r.mode);
          return (
            <li key={r.name} className="v-travel-item">
              <Icon className="v-mode-icon" aria-hidden="true" />
              <span className="v-mode">{r.mode}</span>
              <span className="v-route-name">{r.name}</span>
              <span className="v-note">{r.note}</span>
            </li>
          );
        })}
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
          {routes.map((r, i) => (
            <button
              key={r.name}
              type="button"
              className={`e-dot${i === active ? " is-on" : ""}`}
              style={{ left: dotLeft(i / (n - 1)) }}
              aria-label={r.mode}
              onClick={() => go(i)}
            />
          ))}
          <span className="e-pearl" aria-hidden="true" data-pearl />
        </div>
      )}
    </div>
  );
}
