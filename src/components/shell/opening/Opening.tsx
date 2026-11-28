"use client";

import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { formatLongDate } from "@/lib/dates";
import { motion, reduced, UNFOLD_EVENT } from "@/lib/motion";
import { playSound, setSound } from "@/lib/sound";

// A name, built one letter at a time. Every letter is two halves (top and bottom) that arrive from opposite sides
// and meet in the middle, where a hair of gold shows the seam for a moment.
function Letters({ text, who }: { text: string; who: "b" | "g" }) {
  return (
    <span className="op-word" aria-hidden="true">
      {[...text].map((ch, i) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: the letters never change
          key={i}
          className="op-ch"
          data-k={`${who}${i}`}
          data-who={who}
        >
          <i className="a">{ch}</i>
          <i className="b">{ch}</i>
          <i className="seam" />
        </span>
      ))}
    </span>
  );
}

// The first screen. The names are constructed from letter halves, the date and the supporting words are revealed
// through a lens that opens from the middle. On tap, every letter flies to its place in Welcome's names and the
// rest of the screen is wiped away, so the typography becomes the invitation.
export function Opening({ guestName }: { guestName?: string }) {
  const [gone, setGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);
  const leaving = useRef(false);
  const t = templateData.opening;
  const { bride, groom, wedding } = userData;

  useGSAP(
    () => {
      const html = document.documentElement;
      html.classList.add("is-shut");
      html.classList.remove("is-open");
      root.current?.classList.add("is-armed");
      if (reduced()) return;
      const g = motion();
      const q = g.utils.selector(root.current as HTMLElement);
      const letters = (who: string) =>
        q(`.op-ch[data-who="${who}"]`) as HTMLElement[];

      g.set(q(".op-ch"), { transformPerspective: 700, opacity: 0 });
      g.set(q(".op-amp"), { opacity: 0 });
      g.set(
        q(
          ".op-date, .op-heading, .op-open, .op-hint, .op-for, .op-guest, .op-rule",
        ),
        { opacity: 0 },
      );

      const tl = g.timeline({ delay: 0.3 });
      intro.current = tl;

      // the frame: four corners draw in from where they stand
      tl.fromTo(
        q(".op-corner"),
        {
          clipPath: (i: number) =>
            [
              "inset(0% 100% 100% 0%)",
              "inset(0% 0% 100% 100%)",
              "inset(100% 100% 0% 0%)",
              "inset(100% 0% 0% 100%)",
            ][i],
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.3,
          stagger: 0.12,
          ease: "power3.inOut",
        },
        0,
      );
      // two huge faint initials sit far behind the names and drift in from opposite sides
      tl.fromTo(
        q(".op-mono-a"),
        { xPercent: -35, rotateY: 40, opacity: 0, transformPerspective: 900 },
        {
          xPercent: 0,
          rotateY: 0,
          opacity: 1,
          duration: 2.4,
          ease: "expo.out",
        },
        0.1,
      ).fromTo(
        q(".op-mono-b"),
        { xPercent: 35, rotateY: -40, opacity: 0, transformPerspective: 900 },
        {
          xPercent: 0,
          rotateY: 0,
          opacity: 1,
          duration: 2.4,
          ease: "expo.out",
        },
        0.1,
      );
      // the guest's line is wiped in from the left, the name below it from the right
      tl.fromTo(
        q(".op-for"),
        { opacity: 1, clipPath: "inset(0 100% 0 0)", x: -18 },
        { clipPath: "inset(0 0% 0 0)", x: 0, duration: 1, ease: "power3.out" },
        0.35,
      ).fromTo(
        q(".op-guest"),
        { opacity: 1, clipPath: "inset(0 0 0 100%)", x: 18 },
        { clipPath: "inset(0 0 0 0%)", x: 0, duration: 1, ease: "power3.out" },
        0.5,
      );
      tl.fromTo(
        q(".op-rule"),
        { opacity: 1, scaleX: 0 },
        { scaleX: 1, duration: 1, ease: "expo.out" },
        0.7,
      );

      // the letters: halves from opposite corners, then the seam flashes
      const build = (els: HTMLElement[], flip: number, at: number) => {
        els.forEach((el, i) => {
          const dir = (i % 2 ? 1 : -1) * flip;
          const a = el.querySelector(".a");
          const b = el.querySelector(".b");
          const seam = el.querySelector(".seam");
          const when = at + i * 0.09;
          tl.fromTo(
            el,
            { rotateX: 40, opacity: 0 },
            { rotateX: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
            when,
          )
            .fromTo(
              a,
              { yPercent: -150, xPercent: dir * 70, rotation: dir * 11 },
              {
                yPercent: 0,
                xPercent: 0,
                rotation: 0,
                duration: 1.35,
                ease: "expo.out",
              },
              when,
            )
            .fromTo(
              b,
              { yPercent: 150, xPercent: -dir * 70, rotation: -dir * 11 },
              {
                yPercent: 0,
                xPercent: 0,
                rotation: 0,
                duration: 1.35,
                ease: "expo.out",
              },
              when,
            )
            .fromTo(
              seam,
              { scaleX: 0, opacity: 1 },
              { scaleX: 1, duration: 0.3, ease: "power2.out" },
              when + 0.7,
            )
            .to(seam, { opacity: 0, duration: 0.5 }, when + 1.0);
        });
      };
      build(letters("b"), 1, 0.7);
      build([...letters("g")].reverse(), -1, 1.55);
      tl.fromTo(
        q(".op-amp"),
        { opacity: 0, rotateY: -110, scale: 0.3, transformPerspective: 600 },
        {
          opacity: 1,
          rotateY: 0,
          scale: 1,
          duration: 1.2,
          ease: "back.out(1.6)",
        },
        1.25,
      );

      // the secondary reveal: a lens that opens from the middle without shifting layout width
      tl.fromTo(
        q(".op-date"),
        { opacity: 1, clipPath: "inset(0 50% 0 50%)" },
        {
          clipPath: "inset(0 0% 0 0%)",
          duration: 1.4,
          ease: "power3.out",
        },
        2.55,
      )
        .fromTo(
          q(".op-heading"),
          { opacity: 1, clipPath: "inset(100% 0 0 0)", y: 10 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 1.1,
            ease: "power3.out",
          },
          2.9,
        )
        .fromTo(
          q(".op-open"),
          { opacity: 1, clipPath: "inset(0 50% 0 50% round 999px)" },
          {
            clipPath: "inset(0 0% 0 0% round 999px)",
            duration: 1,
            ease: "power3.inOut",
          },
          3.3,
        )
        .fromTo(
          q(".op-hint"),
          { opacity: 0 },
          { opacity: 1, duration: 1.2 },
          3.8,
        );

      // the initials follow the guest's finger very slightly: depth
      const el = root.current as HTMLElement;
      const moveA = g.quickTo(q(".op-mono-a")[0], "x", {
        duration: 1.2,
        ease: "power3",
      });
      const moveB = g.quickTo(q(".op-mono-b")[0], "x", {
        duration: 1.2,
        ease: "power3",
      });
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const k = (e.clientX - r.left) / r.width - 0.5;
        moveA(k * -14);
        moveB(k * 22);
      };
      el.addEventListener("pointermove", onMove);
      return () => el.removeEventListener("pointermove", onMove);
    },
    { scope: root },
  );

  const finish = () => {
    const html = document.documentElement;
    html.classList.remove("is-shut");
    html.classList.add("is-open");
    // the names now stand in Welcome; the Opening is gone in the same moment, so nothing jumps
    if (root.current) root.current.style.visibility = "hidden";
    window.dispatchEvent(new Event(UNFOLD_EVENT));
    setGone(true);
  };

  const open = () => {
    if (leaving.current) return;
    leaving.current = true;
    setSound(true);
    playSound("whoosh");
    if (reduced() || !root.current) {
      finish();
      return;
    }
    intro.current?.progress(1);
    const g = motion();
    const q = g.utils.selector(root.current);
    const tl = g.timeline({ onComplete: finish });

    // every letter flies to the same letter of the name in Welcome (position, size, colour)
    for (const el of q(".op-ch") as HTMLElement[]) {
      const dest = document.querySelector(`.wn-ch[data-k="${el.dataset.k}"]`);
      if (!dest) continue;
      g.set(el, {
        x: 0,
        y: 0,
        scale: 1,
        transformOrigin: "center center",
        rotateX: 0,
      });
      const c = el.getBoundingClientRect();
      const r = dest.getBoundingClientRect();
      const i = Number(el.dataset.k?.slice(1));
      const elFs = Number.parseFloat(getComputedStyle(el).fontSize) || 1;
      const destFs = Number.parseFloat(getComputedStyle(dest).fontSize) || elFs;
      const scale = destFs / elFs;
      tl.to(
        el,
        {
          x: r.left + r.width / 2 - (c.left + c.width / 2),
          y: r.top + r.height / 2 - (c.top + c.height / 2),
          scale,
          color: "#8f6b2e",
          duration: 1.25,
          ease: "power3.inOut",
        },
        0.08 + (el.dataset.who === "g" ? 0.12 : 0) + i * 0.025,
      );
    }
    const amp = document.querySelector(".gold-amp-mark");
    const opAmp = q(".op-amp")[0] as HTMLElement | undefined;
    if (amp && opAmp) {
      g.set(opAmp, {
        x: 0,
        y: 0,
        scale: 1,
        transformOrigin: "center center",
        rotateY: 0,
      });
      const c = opAmp.getBoundingClientRect();
      const r = amp.getBoundingClientRect();
      const elFs = Number.parseFloat(getComputedStyle(opAmp).fontSize) || 1;
      const destFs = Number.parseFloat(getComputedStyle(amp).fontSize) || elFs;
      const scale = destFs / elFs;
      tl.to(
        opAmp,
        {
          x: r.left + r.width / 2 - (c.left + c.width / 2),
          y: r.top + r.height / 2 - (c.top + c.height / 2),
          scale,
          color: "#b8924a",
          duration: 1.25,
          ease: "power3.inOut",
        },
        0.14,
      );
    }
    // everything else is wiped away, each piece in its own direction
    tl.to(
      q(".op-for"),
      {
        clipPath: "inset(0 0 0 100%)",
        x: 30,
        duration: 0.7,
        ease: "power3.in",
      },
      0,
    )
      .to(
        q(".op-guest"),
        {
          clipPath: "inset(0 100% 0 0)",
          x: -30,
          duration: 0.7,
          ease: "power3.in",
        },
        0.05,
      )
      .to(q(".op-rule"), { scaleX: 0, duration: 0.6, ease: "power3.in" }, 0)
      .to(
        q(".op-date"),
        {
          clipPath: "inset(0 50% 0 50%)",
          letterSpacing: "1.1em",
          duration: 0.8,
          ease: "power3.in",
        },
        0,
      )
      .to(
        q(".op-heading"),
        {
          clipPath: "inset(0 0 100% 0)",
          y: -10,
          duration: 0.7,
          ease: "power3.in",
        },
        0.05,
      )
      .to(
        q(".op-open"),
        {
          clipPath: "inset(0 50% 0 50% round 999px)",
          duration: 0.6,
          ease: "power3.in",
        },
        0,
      )
      .to(q(".op-hint"), { opacity: 0, duration: 0.4 }, 0)
      .to(
        q(".op-corner"),
        {
          scale: 1.6,
          opacity: 0,
          duration: 0.9,
          ease: "power3.in",
          stagger: 0.05,
        },
        0.1,
      )
      .to(
        q(".op-mono-a"),
        { xPercent: -40, opacity: 0, duration: 1.1, ease: "power3.in" },
        0.1,
      )
      .to(
        q(".op-mono-b"),
        { xPercent: 40, opacity: 0, duration: 1.1, ease: "power3.in" },
        0.1,
      )
      // the white screen thins away, and the closed invitation underneath comes to light
      .to(
        q(".op-bg"),
        { opacity: 0, duration: 1.15, ease: "power2.inOut" },
        0.3,
      );
  };

  if (gone) return null;

  return (
    <div
      ref={root}
      className="op"
      role="dialog"
      aria-modal="true"
      aria-labelledby="op-title"
    >
      <div className="op-bg" aria-hidden="true" />
      <div className="op-depth" aria-hidden="true">
        <span className="op-mono op-mono-a">{bride.firstName[0]}</span>
        <span className="op-mono op-mono-b">{groom.firstName[0]}</span>
      </div>
      <span className="op-corner op-corner-tl" aria-hidden="true" />
      <span className="op-corner op-corner-tr" aria-hidden="true" />
      <span className="op-corner op-corner-bl" aria-hidden="true" />
      <span className="op-corner op-corner-br" aria-hidden="true" />

      <div className="op-inner">
        {guestName && (
          <>
            <p className="op-for">{t.specialFor}</p>
            <p className="op-guest">{guestName}</p>
          </>
        )}
        <span className="op-rule" aria-hidden="true" />
        <h1 id="op-title" className="op-names">
          <span className="sr-only">
            {bride.firstName} & {groom.firstName}
          </span>
          <Letters text={bride.firstName} who="b" />
          <span className="op-amp" aria-hidden="true">
            &amp;
          </span>
          <Letters text={groom.firstName} who="g" />
        </h1>
        <p className="op-date">
          {formatLongDate(wedding.date, wedding.timeZone)}
        </p>
        <p className="op-heading">{t.heading}</p>
        <button type="button" className="e-btn op-open" onClick={open}>
          {t.openButton}
        </button>
        <p className="op-hint">{t.hint}</p>
      </div>
    </div>
  );
}
