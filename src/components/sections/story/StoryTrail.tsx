"use client";

import { useEffect, useRef } from "react";
import { getScreen } from "@/lib/screen";
import { playPearl } from "@/lib/sound";

type Chapter = { when: string; title: string; text: string };

// A gold line fills down the middle as the guest scrolls. When it reaches a pearl, that memory opens
// (the card rises in and a ripple spreads from the pearl), alternating left and right.
export function StoryTrail({ chapters }: { chapters: Chapter[] }) {
  const trail = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const host = trail.current;
    const screen = getScreen();
    if (!host || !screen) return;
    const shown = new Set<number>();
    let first = true;
    let raf = 0;

    const update = () => {
      raf = 0;
      const hostTop = host.getBoundingClientRect().top;
      const tipY =
        screen.getBoundingClientRect().top +
        screen.clientHeight * 0.64 -
        hostTop;
      // the line runs past the last memory to the section's end, where Family picks it up
      const lh =
        fill.current?.parentElement?.clientHeight || host.clientHeight || 1;
      const reach = Math.min(Math.max(tipY, 0), lh);
      if (fill.current) fill.current.style.transform = `scaleY(${reach / lh})`;
      items.current.forEach((el, i) => {
        if (!el) return;
        const pearl = el.querySelector(".s-pearl");
        if (!pearl) return;
        const y = pearl.getBoundingClientRect().top - hostTop;
        const reached = tipY >= y;
        if (reached !== el.classList.contains("is-gold")) {
          el.classList.toggle("is-gold", reached);
          if (reached && !first) playPearl();
        }
        if (reached && !shown.has(i)) {
          shown.add(i);
          el.classList.add("is-in");
        }
      });
      first = false;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    const ro = new ResizeObserver(onScroll);
    ro.observe(host);
    screen.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      screen.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={trail} className="s-trail">
      <span className="s-line" aria-hidden="true">
        <span ref={fill} className="s-line-fill" />
      </span>
      {chapters.map((c, i) => (
        <article
          key={c.when}
          ref={(el) => {
            items.current[i] = el;
          }}
          className={`s-chapter ${i % 2 === 0 ? "is-left" : "is-right"}`}
        >
          <span className="s-pearl" aria-hidden="true" />
          <div className="s-card">
            <span className="s-when">{c.when}</span>
            <h3 className="s-title">{c.title}</h3>
            <p className="s-text">{c.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
