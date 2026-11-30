"use client";

import { type RefObject, useLayoutEffect } from "react";

// The rule for the names that matter (bride, groom, guest, event, venue): keep the name on one line by making the
// letters smaller, but never below 60%. A name still too long after that wraps (at most 2 lines), so it is never cut.
export const FIT_EVENT = "name-fit";
const FLOOR = 0.6;

export function fitName(el: HTMLElement) {
  el.style.fontSize = "";
  const base = Number.parseFloat(getComputedStyle(el).fontSize);
  const have = el.clientWidth; // the room the name has, measured while it wraps
  const keep = el.style.whiteSpace;
  el.style.whiteSpace = "nowrap";
  const range = document.createRange();
  range.selectNodeContents(el);
  const need = range.getBoundingClientRect().width; // the width of the name on one line
  el.style.whiteSpace = keep;
  if (need > have && have > 0) {
    el.style.fontSize = `${Math.max(FLOOR, have / need) * base}px`;
  }
}

export function useFitName(ref: RefObject<HTMLElement | null>, text: string) {
  // biome-ignore lint/correctness/useExhaustiveDependencies: the text changes the width
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const run = () => {
      fitName(el);
      window.dispatchEvent(new Event(FIT_EVENT));
    };
    run();
    const box = el.parentElement;
    const ro = new ResizeObserver(run);
    if (box) ro.observe(box);
    document.fonts?.ready.then(run);
    return () => ro.disconnect();
  }, [ref, text]);
}
