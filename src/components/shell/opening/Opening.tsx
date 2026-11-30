"use client";

import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { useGSAP } from "@gsap/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FitName } from "@/components/ui/FitName";
import { GoldAmpersand } from "@/components/ui/Ornament";
import { formatLongDate } from "@/lib/dates";
import { motion, reduced, UNFOLD_EVENT } from "@/lib/motion";
import { playSound, setSound } from "@/lib/sound";
import { FIT_EVENT } from "@/lib/useFitName";

const AUTO_OPEN_SECONDS = 5;

type Box = {
  left: number;
  top: number;
  width: number;
  height: number;
  fontSize?: string;
  lineHeight?: string;
};
type Slots = { b: Box | null; amp: Box | null; g: Box | null };

// A name written letter by letter. It is drawn exactly like the name in Welcome (same font, size, wrapping and place),
// so when the Opening goes away the name is already where it belongs and nothing moves.
function Name({ text, who }: { text: string; who: "b" | "g" }) {
  return (
    <>
      {[...text].map((ch, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the letters never change
        <span key={i} className="op-ch" data-who={who}>
          {ch}
        </span>
      ))}
    </>
  );
}

// The first screen. The bride's name is written from its first letter, the groom's from its last, each in the place it
// has in Welcome. The date and words open from the middle; if the guest has not tapped within 5 seconds, the
// invitation opens itself. Opening: the page unfolds into blue-white light, which opens as the arch of Welcome.
export function Opening({ guestName }: { guestName?: string }) {
  const [gone, setGone] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [slots, setSlots] = useState<Slots>({ b: null, amp: null, g: null });
  const root = useRef<HTMLDivElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);
  const leaving = useRef(false);
  const unfolded = useRef(false);
  const t = templateData.opening;
  const { bride, groom, wedding } = userData;

  // read where Welcome puts the two names and the ampersand, so the Opening can stand them in the same places
  useLayoutEffect(() => {
    const read = () => {
      const host = root.current?.getBoundingClientRect();
      if (!host) return;
      const pick = (sel: string, font = false): Box | null => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return {
          left: r.left - host.left,
          top: r.top - host.top,
          width: r.width,
          height: r.height,
          fontSize: font ? cs.fontSize : undefined,
          lineHeight: font ? cs.lineHeight : undefined,
        };
      };
      setSlots({
        b: pick(".w-name-1", true),
        amp: pick(".w-names .gold-amp"),
        g: pick(".w-name-2", true),
      });
    };
    read();
    window.addEventListener("resize", read);
    window.addEventListener(FIT_EVENT, read);
    document.fonts?.ready.then(read);
    return () => {
      window.removeEventListener("resize", read);
      window.removeEventListener(FIT_EVENT, read);
    };
  }, []);

  useGSAP(
    () => {
      const html = document.documentElement;
      html.classList.add("is-shut");
      html.classList.remove("is-open");
      root.current?.classList.add("is-armed");
      if (reduced()) {
        setCount(AUTO_OPEN_SECONDS);
        return;
      }
      const g = motion();
      const q = g.utils.selector(root.current as HTMLElement);

      g.set(q(".op-ch"), { opacity: 0 });
      g.set(q(".op-amp-box"), { opacity: 0 });
      g.set(
        q(
          ".op-date, .op-heading, .op-open, .op-hint, .op-for, .op-guest, .op-rule",
        ),
        { opacity: 0 },
      );

      const tl = g.timeline({
        delay: 0.3,
        onComplete: () => setCount(AUTO_OPEN_SECONDS),
      });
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

      // the bride's name is written from its first letter; the groom's from its last
      const letters = (who: string) =>
        q(`.op-ch[data-who="${who}"]`) as HTMLElement[];
      const write = (els: HTMLElement[], at: number) =>
        tl.fromTo(
          els,
          { opacity: 0, filter: "blur(6px)", scale: 0.86 },
          {
            opacity: 1,
            filter: "blur(0px)",
            scale: 1,
            duration: 0.7,
            ease: "power2.out",
            stagger: 0.09,
          },
          at,
        );
      write(letters("b"), 0.7);
      write([...letters("g")].reverse(), 1.4);
      tl.fromTo(
        q(".op-amp-box"),
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.6)" },
        1.15,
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

  // Welcome begins to open behind the blue-white light (once)
  const unfold = () => {
    if (unfolded.current) return;
    unfolded.current = true;
    const html = document.documentElement;
    html.classList.remove("is-shut");
    html.classList.add("is-open");
    window.dispatchEvent(new Event(UNFOLD_EVENT));
  };

  const finish = () => {
    unfold();
    // the names already stand where Welcome has them; the Opening goes in the same moment, so nothing moves
    if (root.current) root.current.style.visibility = "hidden";
    setGone(true);
  };

  // `auto` is the countdown reaching 0: no tap happened, so sound is not switched on (a browser would not allow it)
  const open = (auto = false) => {
    if (leaving.current) return;
    leaving.current = true;
    if (!auto) {
      setSound(true);
      playSound("whoosh");
    }
    if (reduced() || !root.current) {
      finish();
      return;
    }
    intro.current?.progress(1);
    const g = motion();
    const q = g.utils.selector(root.current);
    const tl = g.timeline({ onComplete: finish });
    tl.timeScale(0.6); // slow, so the light can be enjoyed

    // everything but the names is wiped away, each piece in its own direction; the names stay where they are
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
      // the invitation unfolds into blue-white light ...
      .fromTo(
        q(".op-glow"),
        { opacity: 0, scale: 0.15 },
        { opacity: 1, scale: 1.5, duration: 1.8, ease: "power2.out" },
        0.4,
      )
      .to(q(".op-door"), { opacity: 1, duration: 0.9, ease: "power1.in" }, 1.1)
      // ... which opens as the arch: a window in the blue-white light that grows to the arch of Welcome
      .add(unfold, 2.2)
      .fromTo(
        q(".op-door"),
        { width: "9%", height: "11%" },
        { width: "78%", height: "90%", duration: 2.4, ease: "power3.inOut" },
        2.2,
      )
      .to(q(".op-glow"), { opacity: 0, duration: 1.2, ease: "power1.in" }, 3.2)
      // then the blue-white light lifts, and the arch and the sea beyond are all there is
      .to(
        q(".op-door"),
        { opacity: 0, duration: 1, ease: "power1.inOut" },
        4.4,
      );
  };

  // count 7 seconds (nothing is shown); when it reaches 0 and the guest has not tapped, open the invitation
  // biome-ignore lint/correctness/useExhaustiveDependencies: `open` only reads refs and is safe to call from here
  useEffect(() => {
    if (count === null || leaving.current) return;
    if (count <= 0) {
      open(true);
      return;
    }
    const id = window.setTimeout(
      () => setCount((c) => (c === null ? c : c - 1)),
      1000,
    );
    return () => window.clearTimeout(id);
  }, [count]);

  if (gone) return null;

  const place = (b: Box | null, extra?: React.CSSProperties) =>
    b
      ? ({
          left: b.left - 1,
          top: b.top,
          width: b.width + 2,
          minHeight: b.height,
          ...(b.fontSize
            ? { fontSize: b.fontSize, lineHeight: b.lineHeight }
            : {}),
          ...extra,
        } as React.CSSProperties)
      : undefined;

  return (
    <div
      ref={root}
      className="op"
      role="dialog"
      aria-modal="true"
      aria-labelledby="op-title"
    >
      <div className="op-bg" aria-hidden="true" />
      <div className="op-glow" aria-hidden="true" />
      <div className="op-door" aria-hidden="true" />
      <div className="op-depth" aria-hidden="true">
        <span className="op-mono op-mono-a">{bride.firstName[0]}</span>
        <span className="op-mono op-mono-b">{groom.firstName[0]}</span>
      </div>
      <span className="op-corner op-corner-tl" aria-hidden="true" />
      <span className="op-corner op-corner-tr" aria-hidden="true" />
      <span className="op-corner op-corner-bl" aria-hidden="true" />
      <span className="op-corner op-corner-br" aria-hidden="true" />

      <div className="op-top">
        {guestName && (
          <>
            <p className="op-for">{t.specialFor}</p>
            <FitName as="p" className="op-guest" text={guestName} />
          </>
        )}
        <span className="op-rule" aria-hidden="true" />
        <p className="op-date">
          {formatLongDate(wedding.date, wedding.timeZone)}
        </p>
        <p className="op-heading">{t.heading}</p>
      </div>

      <h1 id="op-title" className="op-names">
        <span className="sr-only">
          {bride.firstName} & {groom.firstName}
        </span>
        <span
          className="op-name op-name-b"
          style={place(slots.b)}
          aria-hidden="true"
        >
          <Name text={bride.firstName} who="b" />
        </span>
        <span
          className="op-amp-box"
          style={place(slots.amp)}
          aria-hidden="true"
        >
          <GoldAmpersand />
        </span>
        <span
          className="op-name op-name-g"
          style={place(slots.g)}
          aria-hidden="true"
        >
          <Name text={groom.firstName} who="g" />
        </span>
      </h1>

      <div className="op-bottom">
        <button type="button" className="e-btn op-open" onClick={() => open()}>
          {t.openButton}
        </button>
        <p className="op-hint">{t.hint}</p>
      </div>
    </div>
  );
}
