"use client";

import { useEffect } from "react";

const HIDE_AFTER = 2600;

// Shows the sound and menu buttons while the guest touches, moves or scrolls the screen, and hides them again
// after a short pause. They stay while the chapters menu is open. (The CSS reads the `hud-on` class.)
export function IdleHud() {
  useEffect(() => {
    const root = document.documentElement;
    let timer = 0;
    const hide = () => {
      if (document.querySelector(".hd-backdrop")) {
        timer = window.setTimeout(hide, HIDE_AFTER);
        return;
      }
      root.classList.remove("hud-on");
    };
    // runs on every scroll and move event: only touch the class when it changes
    const show = () => {
      if (!root.classList.contains("hud-on")) root.classList.add("hud-on");
      window.clearTimeout(timer);
      timer = window.setTimeout(hide, HIDE_AFTER);
    };
    const opts = { passive: true, capture: true } as const;
    const events = [
      "pointerdown",
      "pointermove",
      "touchstart",
      "wheel",
      "scroll",
      "keydown",
    ] as const;
    for (const ev of events) window.addEventListener(ev, show, opts);
    return () => {
      for (const ev of events) window.removeEventListener(ev, show, opts);
      window.clearTimeout(timer);
      root.classList.remove("hud-on");
    };
  }, []);
  return null;
}
