"use client";

import { Feather, Send, Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { playPearl, playSound } from "@/lib/sound";
import { getScreen } from "@/lib/screen";

type Wish = { name: string; message: string };
type Item = Wish & { id: number; fresh?: boolean };
type Labels = {
  messagePlaceholder: string;
  send: string;
  empty: string;
  success: string;
};

// The pearls sit on a gentle arch: the one in the middle is the biggest, the ones at the sides sink and shrink.
const LIFT = 20; // how far, in px, a pearl sinks at the edges
const RANGE = 3.2; // cells from the middle where the sink is full
const AUTO_MS = 7000;
const IDLE_MS = 10000;

// Every guest's wish is a pearl on a string. Swipe along the string and the pearl in the middle shows its wish above.
// It moves on by itself every few seconds until a guest touches it. A feather icon opens a small card to leave a wish:
// it joins the string as a new pearl and reaches the couple on WhatsApp.
// The string is tripled so the guest can swipe in either direction indefinitely (infinite loop).
export function WishPearls(p: {
  wishes: Wish[];
  t: Labels;
  guestName: string;
  phone: string;
  couple: string;
}) {
  const [list, setList] = useState<Item[]>(() =>
    p.wishes.map((w, i) => ({ ...w, id: i })),
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem("shoreline-wishes");
      if (!saved) return;
      const extra = JSON.parse(saved) as Wish[];
      if (!Array.isArray(extra) || !extra.length) return;
      setList((prev) => [
        ...extra.map((w, idx) => ({
          ...w,
          id: p.wishes.length + idx + 1,
          fresh: true,
        })),
        ...prev,
      ]);
      nextId.current = p.wishes.length + extra.length + 1;
    } catch {
      // Ignore storage errors.
    }
  }, [p.wishes.length]);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const track = useRef<HTMLUListElement>(null);
  const curve = useRef<SVGPathElement>(null);
  const cells = useRef<(HTMLLIElement | null)[]>([]);
  const block = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const firstAt = useRef(true);
  const touched = useRef(0);
  const nextId = useRef(p.wishes.length);
  const n = list.length;

  // The visible list is tripled: [copy A | real | copy B]
  // so the guest can always swipe in both directions without hitting an edge.
  const triple = n > 1 ? [...list, ...list, ...list] : list;
  const tripleN = triple.length;

  // Stable helpers via useCallback so useEffect deps are satisfied without re-subscribing.
  const cellW = useCallback(() => cells.current[0]?.offsetWidth || 36, []);

  const scrollTo = useCallback(
    (i: number, behavior: ScrollBehavior = "smooth") => {
      const el = track.current;
      if (el)
        el.scrollTo({
          left: i * (cells.current[0]?.offsetWidth || 36),
          behavior,
        });
    },
    [],
  );

  const loopSnap = useCallback((nVal: number) => {
    if (nVal < 2) return;
    const el = track.current;
    if (!el) return;
    const cell = cells.current[0]?.offsetWidth || 36;
    const pos = Math.round(el.scrollLeft / cell);
    if (pos < nVal) {
      el.scrollLeft = (pos + nVal) * cell;
    } else if (pos >= nVal * 2) {
      el.scrollLeft = (pos - nVal) * cell;
    }
  }, []);

  // Keep every pearl on the arch, find the one in the middle, and draw the gold curve through them.
  useEffect(() => {
    const el = track.current;
    if (!el) return;

    // Start in the middle copy so there is room to scroll in both directions.
    if (n > 1) el.scrollLeft = n * cellW();

    let raf = 0;
    const layout = () => {
      raf = 0;
      loopSnap(n);
      const cell = cellW();
      const pos = el.scrollLeft / cell;
      cells.current.forEach((li, i) => {
        if (!li) return;
        const d = i - pos;
        const a = Math.min(Math.abs(d), RANGE);
        const y = LIFT * (a / RANGE) ** 2;
        const s = 1 - 0.18 * Math.min(Math.abs(d), 3);
        li.style.transform = `translateY(${y.toFixed(1)}px) scale(${s.toFixed(3)})`;
        li.style.opacity = String(1 - 0.17 * Math.min(Math.abs(d), 3));
      });
      const first = cells.current[0];
      if (curve.current && first) {
        const w = el.clientWidth;
        const y0 = first.offsetTop + first.offsetHeight / 2;
        const half = w / 2 / cell;
        const pts: string[] = [];
        for (let k = -half; k <= half + 0.01; k += half / 12) {
          const a = Math.min(Math.abs(k), RANGE);
          pts.push(
            `${(w / 2 + k * cell).toFixed(1)} ${(y0 + LIFT * (a / RANGE) ** 2).toFixed(1)}`,
          );
        }
        curve.current.setAttribute("d", `M${pts.join("L")}`);
      }
      // Map the tripled index back to the real list index
      const rawIdx = Math.min(tripleN - 1, Math.max(0, Math.round(pos)));
      setAt(rawIdx % n);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(layout);
    };
    layout();
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [n, tripleN, cellW, loopSnap]);

  // Auto-advance: move one pearl forward every AUTO_MS when idle.
  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => {
      if (!visible.current || open || Date.now() - touched.current < IDLE_MS)
        return;
      const el = track.current;
      if (!el) return;
      const cell = cells.current[0]?.offsetWidth || 36;
      scrollTo(Math.round(el.scrollLeft / cell) + 1);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [n, open, scrollTo]);

  // know whether the pearls are on screen: they only move on, and make a sound, while the guest can see them
  useEffect(() => {
    const el = block.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
      },
      { root: getScreen() },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the pearl sound each time the chosen pearl changes
  useEffect(() => {
    if (firstAt.current) {
      firstAt.current = false;
      return;
    }
    if (visible.current) playPearl();
  }, [at]);

  const touch = () => {
    touched.current = Date.now();
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = String(
      new FormData(e.currentTarget).get("message") ?? "",
    ).trim();
    if (!message) return;
    playSound("whoosh");
    nextId.current += 1;
    const entry = { name: p.guestName, message };
    try {
      const saved = localStorage.getItem("shoreline-wishes");
      const prev = saved ? (JSON.parse(saved) as Wish[]) : [];
      localStorage.setItem("shoreline-wishes", JSON.stringify([entry, ...prev]));
    } catch {
      // Ignore storage errors.
    }
    setList((l) => [
      { ...entry, id: nextId.current, fresh: true },
      ...l,
    ]);
    setOpen(false);
    setSent(true);
    touch();
    // Jump to the new pearl at position 0 of the middle copy
    requestAnimationFrame(() => scrollTo(n, "instant"));
  };

  const wish = list[at];

  return (
    <div ref={block} className="wi-block">
      {wish ? (
        <figure key={wish.id} className="wi-card" aria-live="polite">
          <span className="wi-quote" aria-hidden="true">
            "
          </span>
          <blockquote className="wi-text">{wish.message}</blockquote>
          <figcaption className="wi-name">{wish.name}</figcaption>
        </figure>
      ) : (
        <p className="wi-empty">{p.t.empty}</p>
      )}

      {n > 0 && (
        <div className="wi-string">
          <svg className="wi-curve" aria-hidden="true">
            <path ref={curve} />
          </svg>
          <ul
            ref={track}
            className="wi-track"
            tabIndex={0}
            aria-label="Guest wishes"
            onPointerDown={touch}
            onWheel={touch}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                touch();
                scrollTo(n + ((at + 1) % n));
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                touch();
                scrollTo(n + ((at - 1 + n) % n));
              }
            }}
          >
            {triple.map((w, i) => (
              <li
                key={`${w.id}-${i}`}
                ref={(el) => {
                  cells.current[i] = el;
                }}
                className="wi-cell"
              >
                <button
                  type="button"
                  className={`wi-bead${i % n === at ? " is-on" : ""}${w.fresh ? " is-fresh" : ""}`}
                  aria-label={w.name}
                  onClick={() => {
                    touch();
                    scrollTo(i);
                  }}
                />
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="wi-write">
        {open ? (
          <form className="wi-form" onSubmit={submit}>
            <label className="wi-field field">
              <span className="sr-only">{p.t.messagePlaceholder}</span>
              <Feather className="wi-field-icon" aria-hidden="true" />
              <textarea
                name="message"
                placeholder={p.t.messagePlaceholder}
                required
                maxLength={240}
                rows={2}
              />
            </label>
            <div className="wi-actions">
              <button
                type="button"
                className="wi-cancel-btn"
                onClick={() => {
                  playSound("tap");
                  setOpen(false);
                }}
              >
                Close
              </button>
              <button type="submit" className="wi-send-btn">
                <Send aria-hidden="true" />
                <span>{p.t.send}</span>
              </button>
            </div>
          </form>
        ) : sent ? (
          <div className="wi-sent-box" role="status">
            <p className="wi-sent">
              <Sparkles aria-hidden="true" />
              <span>{p.t.success}</span>
            </p>
            <button
              type="button"
              className="wi-feather-btn"
              onClick={() => {
                playSound("tap");
                touch();
                setSent(false);
                setOpen(true);
              }}
            >
              <Feather aria-hidden="true" />
              <span>Write another</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="wi-feather-btn"
            onClick={() => {
              playSound("tap");
              touch();
              setOpen(true);
            }}
          >
            <Feather aria-hidden="true" />
            <span>{p.t.send}</span>
          </button>
        )}
      </div>
    </div>
  );
}
