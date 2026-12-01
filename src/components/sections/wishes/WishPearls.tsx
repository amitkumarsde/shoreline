"use client";

import {
  ChevronRight,
  Feather,
  MessageSquareHeart,
  Send,
  X,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CloseButton } from "@/components/ui/CloseButton";
import { ShellMark } from "@/components/ui/Ornament";
import { getScreen } from "@/lib/screen";
import { sessionRead, sessionWrite } from "@/lib/session";
import { playSound } from "@/lib/sound";

type Wish = { name: string; message: string };
type Item = Wish & { id: number; fresh?: boolean };
type Labels = {
  messagePlaceholder: string;
  send: string;
  empty: string;
  success: string;
};

const AUTO_MS = 6500;
const IDLE_MS = 10000;

function WishCard({
  wish,
  onReadMore,
}: {
  wish: Item;
  onReadMore: (wish: Item) => void;
}) {
  const textRef = useRef<HTMLQuoteElement>(null);
  const [clipped, setClipped] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-measure whenever the wish changes
  useLayoutEffect(() => {
    const el = textRef.current;
    setClipped(!!el && el.scrollHeight > el.clientHeight + 1);
  }, [wish.id, wish.message]);

  return (
    <figure className="wi-card">
      <span className="ornate-shape" aria-hidden="true">
        <span className="ornate-card" />
        <span className="ornate-bump" />
      </span>
      <ShellMark className="ornate-crest" />
      <span className="wi-quote" aria-hidden="true">
        "
      </span>
      <blockquote ref={textRef} className="wi-text">
        {wish.message}
      </blockquote>
      <figcaption className="wi-name">{wish.name}</figcaption>
      {clipped && (
        <button
          type="button"
          className="wi-more"
          onClick={() => onReadMore(wish)}
        >
          Read full wish
        </button>
      )}
      <ShellMark className="ornate-seal" />
    </figure>
  );
}

// Wishes: simple horizontal x-axis scroll with smooth auto-scroll when idle (no pearl pagination indicators).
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
  const nextId = useRef(p.wishes.length);

  useEffect(() => {
    try {
      const saved = sessionRead("shoreline-wishes");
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

  const [fullWish, setFullWish] = useState<Item | null>(null);
  const [allOpen, setAllOpen] = useState(false);

  const modalOpen = Boolean(fullWish || allOpen);
  useEffect(() => {
    document.documentElement.classList.toggle("wi-modal-open", modalOpen);
    return () => {
      document.documentElement.classList.remove("wi-modal-open");
    };
  }, [modalOpen]);
  const track = useRef<HTMLUListElement>(null);
  const block = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const touched = useRef(0);
  const n = list.length;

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

  // Auto-advance horizontally when visible and idle.
  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => {
      if (
        !visible.current ||
        fullWish ||
        allOpen ||
        Date.now() - touched.current < IDLE_MS
      )
        return;
      const el = track.current;
      if (!el || !el.clientWidth) return;
      const cur = Math.round(el.scrollLeft / el.clientWidth);
      const next = (cur + 1) % n;
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [n, fullWish, allOpen]);

  // the slide sound each time the wish on screen changes
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let shown = 0;
    const onScroll = () => {
      if (!el.clientWidth) return;
      const now = Math.round(el.scrollLeft / el.clientWidth);
      if (now === shown) return;
      shown = now;
      playSound("slide");
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const touch = () => {
    touched.current = Date.now();
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const message = String(new FormData(form).get("message") ?? "").trim();
    if (!message) return;
    playSound("whoosh");
    nextId.current += 1;
    const entry = { name: p.guestName, message };
    try {
      const saved = sessionRead("shoreline-wishes");
      const prev = saved ? (JSON.parse(saved) as Wish[]) : [];
      sessionWrite("shoreline-wishes", JSON.stringify([entry, ...prev]));
    } catch {
      // Ignore a damaged saved value.
    }
    setList((l) => [{ ...entry, id: nextId.current, fresh: true }, ...l]);
    form.reset();
    touch();
    requestAnimationFrame(() =>
      track.current?.scrollTo({ left: 0, behavior: "smooth" }),
    );
  };

  useEffect(() => {
    if (!fullWish && !allOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFullWish(null);
        setAllOpen(false);
      }
    };
    document.documentElement.classList.add("is-dialog");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("is-dialog");
      window.removeEventListener("keydown", onKey);
    };
  }, [fullWish, allOpen]);

  const portalHost = (() => {
    const s = getScreen();
    return s ? (s.parentElement ?? s) : null;
  })();

  return (
    <div ref={block} className="wi-block">
      {fullWish &&
        portalHost &&
        createPortal(
          <div
            className="wi-full"
            role="dialog"
            aria-modal="true"
            aria-label={`Wish from ${fullWish.name}`}
          >
            <div className="wi-full-card">
              <button
                type="button"
                className="wi-full-close"
                aria-label="Close"
                onClick={() => {
                  playSound("tap");
                  setFullWish(null);
                }}
              >
                <X aria-hidden="true" />
              </button>
              <span className="wi-quote" aria-hidden="true">
                "
              </span>
              <p className="wi-full-text">{fullWish.message}</p>
              <p className="wi-full-name">{fullWish.name}</p>
            </div>
          </div>,
          portalHost,
        )}

      {allOpen &&
        portalHost &&
        createPortal(
          <div
            className="wi-full wi-full-all"
            role="dialog"
            aria-modal="true"
            aria-label="All guest wishes"
          >
            <CloseButton
              onClick={() => {
                playSound("tap");
                setAllOpen(false);
              }}
            />
            <div className="wi-full-card wi-all-card">
              <p className="wi-all-heading">All Wishes</p>
              <ul className="wi-all-list">
                {list.map((w) => (
                  <li key={w.id} className="wi-all-item">
                    <p className="wi-full-text">{w.message}</p>
                    <p className="wi-full-name">{w.name}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>,
          portalHost,
        )}

      {n > 0 ? (
        <>
          <ul
            ref={track}
            className="wi-cards-track"
            aria-label="Guest wishes"
            onPointerDown={touch}
            onTouchStart={touch}
            onWheel={touch}
          >
            {list.map((w) => (
              <li key={w.id} className="wi-cards-slide">
                <WishCard
                  wish={w}
                  onReadMore={(chosen) => {
                    playSound("tap");
                    touch();
                    setFullWish(chosen);
                  }}
                />
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="wi-all-btn"
            onClick={() => {
              playSound("tap");
              touch();
              setAllOpen(true);
            }}
          >
            <MessageSquareHeart aria-hidden="true" />
            <span>View all</span>
            <ChevronRight aria-hidden="true" />
          </button>
        </>
      ) : (
        <p className="wi-empty">{p.t.empty}</p>
      )}

      <div className="wi-write">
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
              onFocus={touch}
              onInput={touch}
            />
          </label>
          <button type="submit" className="wi-send-btn" aria-label={p.t.send}>
            <Send aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
