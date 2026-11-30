"use client";

import { useEffect } from "react";
import { getScreen } from "@/lib/screen";
import { startLoop, stopLoop } from "@/lib/sound";

// The sound of falling sand while the hourglass is on screen. It follows the sound button, and goes quiet when the
// guest scrolls away or leaves the tab.
export function SandSound({ target }: { target: string }) {
  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? startLoop("sand") : stopLoop("sand")),
      { root: getScreen(), threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stopLoop("sand");
    };
  }, [target]);
  return null;
}
