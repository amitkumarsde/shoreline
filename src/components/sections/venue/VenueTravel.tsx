"use client";

import { useEffect, useRef, useState } from "react";

type Route = { mode: string; name: string; note: string };

// "Getting there" — one route at a time, swiped horizontally. A pearl dot per route
// slides along a line at the bottom, same pattern as EventsCarousel.
export function VenueTravel({
  routes,
  title,
}: {
  routes: Route[];
  title: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const n = routes.length;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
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

  const go = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="v-travel-carousel">
      <p className="v-travel-title">{title}</p>
      <ul ref={track} className="v-travel-track">
        {routes.map((r) => (
          <li key={r.name} className="v-travel-item">
            <span className="v-mode">{r.mode}</span>
            <span className="v-route-name">{r.name}</span>
            <span className="v-note">{r.note}</span>
          </li>
        ))}
      </ul>
      {n > 1 && (
        <div className="v-travel-dots" aria-hidden="true">
          {routes.map((r, i) => (
            <button
              key={r.name}
              type="button"
              className={`v-travel-dot${active === i ? " is-on" : ""}`}
              onClick={() => go(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
