"use client";

import { useEffect, useRef } from "react";
import { getScreen } from "@/lib/screen";
import { playSound } from "@/lib/sound";

// A hand-finished pocket-watch face on clear glass. It shows the time LEFT:
// the hands travel anticlockwise as the wedding comes closer. Angles are never wrapped,
// so a hand never spins backwards at 12.
const ROMAN = [
  "XII",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
];

// A tiny deterministic wobble so the engraved marks feel hand-cut, not stamped.
const wob = (i: number, k: number) => Math.sin(i * 12.9898 + k * 78.233) * 0.5;

const TICKS = Array.from({ length: 60 }, (_, i) => {
  const major = i % 5 === 0;
  const a = (i * 6 * Math.PI) / 180;
  const r1 = 86;
  const r2 = major ? 77.5 + wob(i, 1) : 81.5 + wob(i, 2) * 0.8;
  return {
    i,
    major,
    x1: 100 + Math.sin(a) * r1,
    y1: 100 - Math.cos(a) * r1,
    x2: 100 + Math.sin(a) * r2,
    y2: 100 - Math.cos(a) * r2,
  };
});

export function Clock({ totalSeconds }: { totalSeconds: number }) {
  const root = useRef<HTMLDivElement>(null);

  // A soft tick-tock once a second while the clock is on screen (silent unless sound is on)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let timer = 0;
    let visible = false;
    let flip = false;
    const beat = () => {
      if (!visible || document.hidden) return;
      playSound(flip ? "tock" : "tick");
      flip = !flip;
      timer = window.setTimeout(beat, 1000 - (Date.now() % 1000) + 5);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        clearTimeout(timer);
        if (visible)
          timer = window.setTimeout(beat, 1000 - (Date.now() % 1000) + 5);
      },
      { root: getScreen() },
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  const second = totalSeconds * 6;
  const minute = totalSeconds * 0.1;
  const hour = totalSeconds / 120;
  const spin = (deg: number) => ({
    transform: `rotate(${deg}deg)`,
    transformOrigin: "100px 100px",
  });

  return (
    <div ref={root} className="c-clock" aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <linearGradient id="k-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6e3aa" />
            <stop offset=".3" stopColor="#c9a25a" />
            <stop offset=".55" stopColor="#f3dfa0" />
            <stop offset=".8" stopColor="#a8803d" />
            <stop offset="1" stopColor="#e9cf8c" />
          </linearGradient>
          <linearGradient id="k-gold2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff2c4" />
            <stop offset=".5" stopColor="#b98f49" />
            <stop offset="1" stopColor="#f0d994" />
          </linearGradient>
          <radialGradient id="k-face" cx=".4" cy=".35" r=".8">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".82" />
            <stop offset=".7" stopColor="#f1f7fa" stopOpacity=".62" />
            <stop offset="1" stopColor="#d3e3ec" stopOpacity=".6" />
          </radialGradient>
          <linearGradient id="k-shine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* clear glass face, the sand shows through */}
        <circle cx="100" cy="100" r="90" fill="url(#k-face)" />

        {/* engraved marks */}
        <g stroke="#2a4660" strokeLinecap="round">
          {TICKS.map((t) => (
            <line
              key={t.i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              strokeWidth={t.major ? 1.5 : 0.7}
              opacity={t.major ? 0.9 : 0.6}
            />
          ))}
        </g>
        <circle
          cx="100"
          cy="100"
          r="86.5"
          fill="none"
          stroke="#2a4660"
          strokeOpacity=".35"
          strokeWidth=".6"
        />

        {/* roman numerals, set radially like the pocket watch */}
        <g
          fill="#1f3b57"
          textAnchor="middle"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontWeight: 700,
            fontSize: 13,
          }}
        >
          {ROMAN.map((n, i) => (
            <text
              key={n}
              x="100"
              y={100 - 62 + 4.5 + wob(i, 3) * 0.6}
              transform={`rotate(${i * 30 + wob(i, 4) * 1.2} 100 100)`}
            >
              {n}
            </text>
          ))}
        </g>

        {/* small engraved flourish */}
        <path
          d="M82 128q18 9 36 0"
          fill="none"
          stroke="#b98f49"
          strokeWidth=".9"
          strokeLinecap="round"
          opacity=".8"
        />
        <circle cx="100" cy="132.5" r="1.3" fill="#b98f49" />

        {/* hour hand: full solid blade */}
        <g className="k-hand" style={spin(hour)}>
          <path
            d="M96 100 L97.6 62 L100 48 L102.4 62 L104 100 L100 109 Z"
            fill="#1f3b57"
            stroke="#fff"
            strokeOpacity=".55"
            strokeWidth=".6"
          />
        </g>
        {/* minute hand: longer, slimmer, full length */}
        <g className="k-hand" style={spin(minute)}>
          <path
            d="M97.4 100 L99 30 L100 17 L101 30 L102.6 100 L100 112 Z"
            fill="#1f3b57"
            stroke="#fff"
            strokeOpacity=".55"
            strokeWidth=".6"
          />
        </g>
        {/* second hand: flat gold, a sharp point at the top, a short tail; steps once a second */}
        <g className="k-second" style={spin(second)}>
          <path d="M100 12 L101.5 98 L100 120 L98.5 98 Z" fill="#c9a257" />
        </g>
        {/* the centre is open: just a thin gold ring, so the glass shows through */}
        <circle
          cx="100"
          cy="100"
          r="4.4"
          fill="none"
          stroke="#c9a257"
          strokeWidth="1.2"
        />

        {/* flat gold ring */}
        <circle
          cx="100"
          cy="100"
          r="93"
          fill="none"
          stroke="#c9a257"
          strokeWidth="5"
        />

        {/* glass reflection */}
        <path
          d="M40 70 A66 66 0 0 1 120 38 A80 80 0 0 0 40 70Z"
          fill="url(#k-shine)"
          opacity=".7"
        />
        <path
          d="M158 150 A64 64 0 0 1 134 168"
          fill="none"
          stroke="#fff"
          strokeOpacity=".6"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
