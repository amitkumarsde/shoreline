"use client";

import { userData } from "@content/user-data";
import { useEffect, useRef, useState } from "react";
import { getScreen } from "@/lib/screen";
import { playSound } from "@/lib/sound";

// Google Maps embed – no API key needed for the basic embed URL.
// The gold pin drops in when the map scrolls into view, same as before.
export function VenueMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const { events, wedding } = userData;
  const main =
    events.find((e) => e.start.startsWith(wedding.date)) ?? events[0];
  const query = encodeURIComponent(main.venue.mapsQuery);
  const src = `https://maps.google.com/maps?q=${query}&output=embed&z=13`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setLive(true);
        io.disconnect();
      },
      { root: getScreen(), rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!live) return;
    const t = setTimeout(() => playSound("pin"), 800);
    return () => clearTimeout(t);
  }, [live]);

  return (
    <div ref={ref} className={`v-map${live ? " is-live" : ""}`}>
      <iframe
        title={main.venue.name}
        src={src}
        className="v-iframe"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        aria-label={`Map showing ${main.venue.name}`}
      />
      <span className="v-pin" aria-hidden="true">
        <svg viewBox="0 0 32 44" aria-hidden="true">
          <defs>
            <linearGradient id="v-gold" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#f1dfae" />
              <stop offset="0.5" stopColor="#c19a55" />
              <stop offset="1" stopColor="#8f6b2e" />
            </linearGradient>
          </defs>
          <path
            d="M16 43C16 43 3 26 3 16a13 13 0 0 1 26 0c0 10-13 27-13 27Z"
            fill="url(#v-gold)"
          />
          <circle cx="16" cy="16" r="5" fill="#fffaf0" />
        </svg>
      </span>
      <span className="v-pin-shadow" aria-hidden="true" />
    </div>
  );
}
