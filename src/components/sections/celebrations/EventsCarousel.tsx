"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Hint } from "@/components/ui/Hint";
import { getScreen } from "@/lib/screen";
import { playSound } from "@/lib/sound";
import { EventDetails, type EventInfo } from "./EventDetails";

type Labels = { dress: string; addToCalendar: string; moreHint: string };

const channels = (hex: string) =>
  [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));

/** The most colourful of an event’s dress colours, so a white or cream first swatch does not make the glow vanish. */
function tint(swatches: string[]) {
  const chroma = (hex: string) => {
    const v = channels(hex);
    return Math.max(...v) - Math.min(...v);
  };
  return swatches.reduce(
    (best, c) => (chroma(c) > chroma(best) ? c : best),
    swatches[0],
  );
}

/** The colour at 34% strength: the same as color-mix(in srgb, c 34%, transparent), which older phones do not know. */
const glow = (hex: string) => `rgb(${channels(hex).join(" ")} / 0.34)`;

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
  const glows = useRef<(HTMLSpanElement | null)[]>([]);
  const slides = useRef<(HTMLLIElement | null)[]>([]);
  const visible = useRef(false);
  const touched = useRef(0);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [moved, setMoved] = useState(false);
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
      const at = p * (n - 1);
      glows.current.forEach((g, i) => {
        if (g) g.style.opacity = String(Math.max(0, 1 - Math.abs(at - i)));
      });
      slides.current.forEach((s, i) => {
        if (!s) return;
        const dist = Math.min(1, Math.abs(at - i));
        s.style.transform = `scale(${(1 - dist * 0.08).toFixed(4)})`;
        s.style.opacity = String((1 - dist * 0.25).toFixed(4));
      });
      const idx = Math.round(at);
      activeRef.current = idx;
      setActive(idx);
      if (el.scrollLeft > 12) setMoved(true); // the guest has swiped: the helper has done its job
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

  // the slide sound each time the item on screen changes (not when it first appears)
  // biome-ignore lint/correctness/useExhaustiveDependencies: it must run each time the celebration on screen changes
  useEffect(() => {
    if (shown.current) {
      shown.current = false;
      return;
    }
    playSound("slide");
  }, [active, n]);

  const touch = () => {
    touched.current = Date.now();
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
      },
      { root: getScreen(), threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const scrollToSlide = useCallback((i: number) => {
    const el = track.current;
    const slide = slides.current[i];
    if (!el || !slide) return;
    const left = slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2;
    el.scrollTo({ left, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => {
      if (!visible.current || Date.now() - touched.current < 8000) return;
      scrollToSlide((activeRef.current + 1) % n);
    }, 8000);
    return () => clearInterval(id);
  }, [n, scrollToSlide]);

  const go = (i: number) => {
    touch();
    scrollToSlide(i);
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
              background: `radial-gradient(closest-side, ${glow(tint(e.dress.swatches))}, transparent)`,
              opacity: i === 0 ? 1 : 0,
            }}
          />
        ))}
      </div>
      <ul
        ref={track}
        className="e-track"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region must be reachable by keyboard
        tabIndex={0}
        aria-label="Wedding celebrations"
        onPointerDown={touch}
        onTouchStart={touch}
        onWheel={touch}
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
        <>
          <button
            type="button"
            className="fx-circle is-transparent e-nav e-prev"
            disabled={active === 0}
            aria-label="Previous celebration"
            onClick={() => go(Math.max(0, active - 1))}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="fx-circle is-transparent e-nav e-next"
            disabled={active === n - 1}
            aria-label="Next celebration"
            onClick={() => go(Math.min(n - 1, active + 1))}
          >
            <ChevronRight aria-hidden="true" />
          </button>
          <Hint
            text={t.moreHint}
            kind="swipe"
            className={moved ? "is-off" : ""}
          />
        </>
      )}
    </>
  );
}
