"use client";

import { Car, Plane, TrainFront } from "lucide-react";
import { useEffect, useRef } from "react";
import { getScreen } from "@/lib/screen";

type Route = { mode: string; name: string; note: string };

const AUTO_MS = 5500;
const IDLE_MS = 9000;

/** An icon for how you travel, so the routes can be told apart at a glance. */
function modeIcon(mode: string) {
  if (/fl|air|plane/i.test(mode)) return Plane;
  if (/train|rail/i.test(mode)) return TrainFront;
  return Car;
}

// "Getting there": simple horizontal x-axis scroll with smooth auto-scroll when idle, no pagination indicators.
export function VenueTravel({
  routes,
  title,
}: {
  routes: Route[];
  title: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const visible = useRef(false);
  const touched = useRef(0);
  const n = routes.length;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
      },
      { root: getScreen() },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => {
      if (!visible.current || Date.now() - touched.current < IDLE_MS) return;
      const el = track.current;
      if (!el || !el.clientWidth) return;
      const cur = Math.round(el.scrollLeft / el.clientWidth);
      const next = (cur + 1) % n;
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [n]);

  const touch = () => {
    touched.current = Date.now();
  };

  return (
    <div className="v-travel-carousel">
      <p className="v-travel-title">{title}</p>
      <ul
        ref={track}
        className="v-travel-track"
        aria-label={title}
        onPointerDown={touch}
        onTouchStart={touch}
        onWheel={touch}
      >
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
    </div>
  );
}
