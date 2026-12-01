"use client";

import hello from "@content/images/story/1-hello.webp";
import letters from "@content/images/story/2-letters.webp";
import stars from "@content/images/story/3-stars.webp";
import forever from "@content/images/story/4-forever.webp";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import flowerFrame1 from "@/assets/flower_frame_1.webp";
import flowerFrame2 from "@/assets/flower_frame_2.webp";
import cornerLeft from "@/assets/flowers_1.webp";
import { Hint } from "@/components/ui/Hint";
import { MarbleFloor } from "@/components/ui/MarbleFloor";
import { HeartDivider } from "@/components/ui/Ornament";
import { SeaBackdrop } from "@/components/ui/SeaBackdrop";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { motion, reduced } from "@/lib/motion";
import { getScreen } from "@/lib/screen";
import { playSound } from "@/lib/sound";

type Chapter = { when: string; title: string; text: string };

// The photograph for each memory, in order. A memory with no photograph shows a soft white-and-blue frame instead.
const PHOTOS = [hello, letters, stars, forever];

// How each photograph takes the place of the one before it: a different mask every time.
const REVEAL = [
  { from: "circle(0% at 84% 22%)", to: "circle(150% at 84% 22%)" },
  { from: "inset(100% 0% 0% 0%)", to: "inset(0% 0% 0% 0%)" },
  { from: "ellipse(0% 0% at 50% 100%)", to: "ellipse(135% 135% at 50% 100%)" },
  { from: "inset(0% 100% 0% 0%)", to: "inset(0% 0% 0% 0%)" },
];

// The story as memories being discovered. One flower-wreathed circle stays on screen; each new
// photograph opens inside it through its own mask while the one before slowly pushes past, and the date, title and
// words change in step with it. Swipe sideways over the picture to see the next memory; the section is one screen
// and the page does not stop. With no motion or no script every memory simply shows one below the other.
export function StoryScroll({
  chapters,
  eyebrow,
  tagline,
  hint,
}: {
  chapters: Chapter[];
  eyebrow: string;
  tagline: string;
  hint: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const n = chapters.length;
  const at = useRef(0);
  const visible = useRef(false);
  const touched = useRef(0);
  const [active, setActive] = useState(0);
  const goTo = useRef<(i: number) => void>(() => {});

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
      el.closest(".story")?.classList.add("has-scrolly");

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

      // the memories, one timeline that is moved to a memory by a swipe or scroll over the picture (the page does not move)
      const dots = q(".s-dot") as HTMLElement[];
      const GAP = 1.3; // time between two memories on the timeline
      const stop = (i: number) => (i === 0 ? 0 : (i - 1) * GAP + 1.2);
      const tl = g.timeline({
        paused: true,
        defaults: { ease: "power2.inOut" },
      });
      dots[0]?.classList.add("is-gold");
      for (let i = 1; i < n; i++) {
        const prev = chs[i - 1];
        const cur = chs[i];
        const at = (i - 1) * GAP;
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
      tl.to({}, { duration: 0.01 }, stop(n - 1));

      const show = (i: number) => {
        const to = Math.max(0, Math.min(n - 1, i));
        if (to === at.current) return;
        at.current = to;
        setActive(to);
        el.classList.add("has-moved"); // the helper has done its job
        for (const [k, d] of dots.entries()) {
          d.classList.toggle("is-gold", k <= to);
        }
        playSound("slideturn");
        tl.tweenTo(stop(to), {
          duration: Math.max(0.5, Math.abs(stop(to) - tl.time()) * 0.9),
          ease: "power2.inOut",
        });
      };
      goTo.current = show;

      // a sideways swipe or drag over the picture moves to the next memory or the one before; up and down still scroll the page
      let lock = 0;
      const step = (dir: number) => {
        const to = at.current + dir;
        if (to < 0 || to > n - 1 || Date.now() < lock) return;
        lock = Date.now() + 900;
        show(to);
      };
      const stage = q(".s-stage")[0] as HTMLElement;
      const onWheel = (e: WheelEvent) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 4)
          return;
        e.preventDefault();
        touched.current = Date.now();
        step(e.deltaX > 0 ? 1 : -1);
      };
      let x0 = 0;
      let y0 = 0;
      let live = false;
      const onDown = (e: PointerEvent) => {
        x0 = e.clientX;
        y0 = e.clientY;
        live = true;
        touched.current = Date.now();
      };
      const onMove = (e: PointerEvent) => {
        if (!live) return;
        const dx = x0 - e.clientX;
        const dy = y0 - e.clientY;
        if (Math.abs(dx) < 24 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
        live = false;
        step(dx > 0 ? 1 : -1);
      };
      const onEnd = () => {
        live = false;
      };
      stage.addEventListener("wheel", onWheel, { passive: false });
      stage.addEventListener("pointerdown", onDown);
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerup", onEnd);
      stage.addEventListener("pointercancel", onEnd);
      return () => {
        stage.removeEventListener("wheel", onWheel);
        stage.removeEventListener("pointerdown", onDown);
        stage.removeEventListener("pointermove", onMove);
        stage.removeEventListener("pointerup", onEnd);
        stage.removeEventListener("pointercancel", onEnd);
      };
    },
    { scope: root, dependencies: [n] },
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const target = el.querySelector(".s-panel") ?? el;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
      },
      { root: getScreen(), threshold: 0.5 },
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => {
      if (!visible.current || reduced() || Date.now() - touched.current < 8000)
        return;
      goTo.current((at.current + 1) % n);
    }, 5000);
    return () => clearInterval(id);
  }, [n]);

  // A tap on a pearl or arrow goes to that memory.
  const jumpTo = (i: number) => {
    touched.current = Date.now();
    goTo.current(i);
  };

  return (
    <div ref={root} className="s-scroll" style={{ ["--n" as string]: n }}>
      <div className="s-panel">
        <SeaBackdrop />
        <MarbleFloor />
        <Image
          src={cornerLeft}
          alt=""
          className="s-corner s-corner-l"
          sizes="46vw"
        />
        <Image
          src={cornerLeft}
          alt=""
          className="s-corner s-corner-r is-mirror"
          sizes="46vw"
        />
        <SectionTitle id="story-title" eyebrow={eyebrow} title={tagline} />
        <div className="s-stage">
          {chapters.map((c, i) => {
            const photo = PHOTOS[i];
            return (
              <article key={c.when} className="s-ch" data-i={i}>
                <div className="s-card">
                  <span className="s-when">{c.when}</span>
                  <h3 className="s-title">{c.title}</h3>
                </div>
                <figure className="s-photo">
                  {photo ? (
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes="(min-width: 600px) 260px, 64vw"
                      className="s-img"
                      priority={i === 0}
                    />
                  ) : (
                    <span className="s-blank" />
                  )}
                </figure>
                <p className="s-text">{c.text}</p>
              </article>
            );
          })}
          <div className="s-frame" aria-hidden="true">
            <span className="s-frame-ring" />
            <Image
              src={flowerFrame1}
              alt=""
              className="s-flower s-flower-1"
              sizes="160px"
              priority
            />
            <Image
              src={flowerFrame2}
              alt=""
              className="s-flower s-flower-2"
              sizes="130px"
              priority
            />
          </div>
          <div className="s-orbit">
            <div className="s-dots">
              {chapters.map((c, i) => {
                const angle = Math.PI * 0.75 + (i / n) * Math.PI * 2;
                const x = (50 + Math.cos(angle) * 55).toFixed(2);
                const y = (50 + Math.sin(angle) * 55).toFixed(2);
                return (
                  <button
                    key={c.when}
                    type="button"
                    className="s-dot"
                    style={{ left: `${x}%`, top: `${y}%` }}
                    aria-label={`${c.when}: ${c.title}`}
                    onClick={() => jumpTo(i)}
                  />
                );
              })}
            </div>
          </div>
          <HeartDivider className="s-fixed s-fixed-heart" />
        </div>
        {n > 1 && (
          <>
            <button
              type="button"
              className="fx-circle is-transparent s-nav s-prev"
              disabled={active === 0}
              aria-label="Previous memory"
              onClick={() => jumpTo(active - 1)}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="fx-circle is-transparent s-nav s-next"
              disabled={active === n - 1}
              aria-label="Next memory"
              onClick={() => jumpTo(active + 1)}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </>
        )}
        <Hint text={hint} kind="swipe" />
      </div>
    </div>
  );
}
