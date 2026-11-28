"use client";

import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getScreen } from "@/lib/screen";
import { playSound } from "@/lib/sound";
import { VenueActions } from "./VenueActions";

// The venue on a Google Maps embed (no API key needed), shown in an arch-shaped window with a thin gold line.
// The map is tinted blue and white to match the card. It does not catch the guest's finger until they tap it,
// so the page keeps scrolling; a small cross takes them back. If the map does not load (offline, or blocked in some
// in-app browsers) the address is shown instead.
export function VenueMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [explore, setExplore] = useState(false);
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

  // give the map a few seconds to load once it is in view; if it has not, show the address instead
  useEffect(() => {
    if (!live || loaded) return;
    const t = setTimeout(() => setFailed(true), 9000);
    return () => clearTimeout(t);
  }, [live, loaded]);

  return (
    <div
      ref={ref}
      className={`v-map${live ? " is-live" : ""}${explore ? " is-explore" : ""}`}
    >
      {live && !failed && (
        <iframe
          title={main.venue.name}
          src={src}
          className="v-iframe"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          aria-label={`Map showing ${main.venue.name}`}
          onLoad={() => setLoaded(true)}
        />
      )}
      <span className="v-tint" aria-hidden="true" />
      {!failed && (
        <>
          <span className="v-ripple" aria-hidden="true" />
          <span className="v-ripple v-ripple-2" aria-hidden="true" />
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
        </>
      )}
      {!explore && !failed && (
        <button
          type="button"
          className="v-cover"
          aria-label="Explore the map"
          onClick={() => {
            playSound("tap");
            setExplore(true);
          }}
        />
      )}
      <VenueActions
        className="v-map-actions"
        address={`${main.venue.name}, ${main.venue.address}`}
        mapsQuery={main.venue.mapsQuery}
        t={templateData.labels.venue}
      />
      {explore && (
        <button
          type="button"
          className="v-close"
          aria-label="Back to the page"
          onClick={() => setExplore(false)}
        >
          <X aria-hidden="true" />
          <span>Done</span>
        </button>
      )}
      {failed && (
        <div className="v-fail">
          <p className="v-fail-text">{templateData.labels.venue.mapError}</p>
          <p className="v-fail-address">
            {main.venue.name}, {main.venue.address}
          </p>
        </div>
      )}
    </div>
  );
}
