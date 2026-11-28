"use client";

import umbrella from "@content/images/story/1-umbrella.webp";
import lodhi from "@content/images/story/2-lodhi.webp";
import sketch from "@content/images/story/3-sketch.webp";
import roka from "@content/images/story/4-roka.webp";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { useRef } from "react";
import { motion, reduced } from "@/lib/motion";
import { getScreen } from "@/lib/screen";
import { playPearl } from "@/lib/sound";

type Chapter = { when: string; title: string; text: string };

// The photograph for each memory, in order. A memory with no photograph shows a soft white-and-blue frame instead.
const PHOTOS = [umbrella, lodhi, sketch, roka];

// How each photograph takes the place of the one before it: a different mask every time.
const REVEAL = [
  { from: "circle(0% at 84% 22%)", to: "circle(150% at 84% 22%)" },
  { from: "inset(100% 0% 0% 0%)", to: "inset(0% 0% 0% 0%)" },
  { from: "ellipse(0% 0% at 50% 100%)", to: "ellipse(135% 135% at 50% 100%)" },
  { from: "inset(0% 100% 0% 0%)", to: "inset(0% 0% 0% 0%)" },
];

// The story as memories being discovered. One arch-shaped frame stays on screen while the guest scrolls; each new
// photograph opens inside it through its own mask while the one before slowly pushes past, and the date, title and
// words change in step with it. It is plain sticky scrolling (the page never stops), and with no motion or no
// script every memory simply shows one below the other.
export function StoryScroll({ chapters }: { chapters: Chapter[] }) {
  const root = useRef<HTMLDivElement>(null);
  const n = chapters.length;

  useGSAP(
    () => {
      const el = root.current;
      if (!el || reduced() || n < 1) return;
      const g = motion();
      const q = g.utils.selector(el);
      const chs = q(".s-ch") as HTMLElement[];
      const part = (ch: HTMLElement, sel: string) =>
        ch.querySelector(sel) as HTMLElement;
      el.classList.add("is-scrolly");

      // resting state: the first memory is on screen, the others wait behind it
      chs.forEach((ch, i) => {
        const copy = [".s-when", ".s-title", ".s-text"].map((s) => part(ch, s));
        if (i > 0) {
          g.set(part(ch, ".s-photo"), {
            clipPath: REVEAL[(i - 1) % REVEAL.length].from,
          });
          g.set(part(ch, ".s-img"), { scale: 1.45 });
          g.set(copy, { clipPath: "inset(0 0 100% 0)" });
        }
      });

      // the arrival: the arch draws itself and the whole frame settles in as the story comes up from Welcome
      g.fromTo(
        q(".s-arch path"),
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            end: "top 25%",
            scrub: 0.6,
          },
        },
      );
      g.fromTo(
        q(".s-stage"),
        { scale: 1.22, yPercent: 8 },
        {
          scale: 1,
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            end: "top top",
            scrub: 0.6,
          },
        },
      );

      // the memories, scrubbed by scroll
      let shown = 0;
      const dots = q(".s-dot") as HTMLElement[];
      const tl = g.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          onUpdate: (self) => {
            const at = Math.round(self.progress * (n - 1));
            for (const [i, d] of dots.entries()) {
              d.classList.toggle("is-gold", i <= at);
            }
            if (at !== shown) {
              shown = at;
              playPearl();
            }
          },
        },
      });
      dots[0]?.classList.add("is-gold");
      for (let i = 1; i < n; i++) {
        const prev = chs[i - 1];
        const cur = chs[i];
        const at = i - 1;
        const dir = i % 2 ? 1 : -1;
        const out = [".s-when", ".s-title", ".s-text"].map((s) =>
          part(prev, s),
        );
        const inn = [".s-when", ".s-title", ".s-text"].map((s) => part(cur, s));
        tl.to(
          out,
          { clipPath: "inset(100% 0 0 0)", duration: 0.28, stagger: 0.04 },
          at + 0.08,
        )
          .fromTo(
            part(cur, ".s-photo"),
            { clipPath: REVEAL[(i - 1) % REVEAL.length].from },
            { clipPath: REVEAL[(i - 1) % REVEAL.length].to, duration: 0.85 },
            at + 0.1,
          )
          .fromTo(
            part(cur, ".s-img"),
            { scale: 1.45, xPercent: dir * 7 },
            { scale: 1, xPercent: 0, duration: 1, ease: "power2.out" },
            at + 0.1,
          )
          .to(
            part(prev, ".s-img"),
            { scale: 1.14, yPercent: -4, duration: 1, ease: "none" },
            at + 0.1,
          )
          .fromTo(
            inn[0],
            { clipPath: "inset(100% 0 0 0)" },
            { clipPath: "inset(0% 0 0 0)", duration: 0.35 },
            at + 0.24,
          )
          .fromTo(
            inn[1],
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.4 },
            at + 0.3,
          )
          .fromTo(
            inn[2],
            { clipPath: "inset(0 0 0 100%)" },
            { clipPath: "inset(0 0 0 0%)", duration: 0.4 },
            at + 0.36,
          );
      }
    },
    { scope: root, dependencies: [n] },
  );

  const jumpTo = (i: number) => {
    const el = root.current;
    const screen = getScreen();
    if (!el || !screen || n < 2) return;
    const top =
      el.getBoundingClientRect().top -
      screen.getBoundingClientRect().top +
      screen.scrollTop;
    const travel = el.offsetHeight - screen.clientHeight;
    if (travel <= 0) return;
    screen.scrollTo({
      top: top + (i / (n - 1)) * travel,
      behavior: reduced() ? "auto" : "smooth",
    });
  };

  return (
    <div ref={root} className="s-scroll" style={{ ["--n" as string]: n }}>
      <div className="s-panel">
        <svg
          className="s-arch"
          viewBox="0 0 100 130"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M1 129V50A49 49 0 0 1 99 50V129" pathLength={1} />
          <path d="M4 129V50A46 46 0 0 1 96 50V129" pathLength={1} />
        </svg>
        <div className="s-stage">
          {chapters.map((c, i) => {
            const photo = PHOTOS[i];
            const jumpTo = (i: number) => {
    const el = root.current;
    const screen = getScreen();
    if (!el || !screen || n < 2) return;
    const top =
      el.getBoundingClientRect().top -
      screen.getBoundingClientRect().top +
      screen.scrollTop;
    const travel = el.offsetHeight - screen.clientHeight;
    if (travel <= 0) return;
    screen.scrollTo({
      top: top + (i / (n - 1)) * travel,
      behavior: reduced() ? "auto" : "smooth",
    });
  };

  return (
              <article key={c.when} className="s-ch" data-i={i}>
                <figure className="s-photo">
                  {photo ? (
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes="(min-width: 600px) 320px, 82vw"
                      className="s-img"
                      priority={i === 0}
                    />
                  ) : (
                    <span className="s-blank" />
                  )}
                </figure>
                <div className="s-card">
                  <span className="s-when">{c.when}</span>
                  <h3 className="s-title">{c.title}</h3>
                  <p className="s-text">{c.text}</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="s-dots">
          {chapters.map((c, i) => (
            <button
              key={c.when}
              type="button"
              className="s-dot"
              aria-label={`${c.when}: ${c.title}`}
              onClick={() => jumpTo(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
