import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// The motion foundation. The phone screen (#screen), not the window, is what scrolls, so ScrollTrigger is told to watch it.
let ready = false;

/** GSAP with ScrollTrigger and Flip registered, and the phone screen set as the default scroller. */
export function motion() {
  if (!ready && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, Flip);
    // the element itself, not the string: inside a scoped useGSAP a string would be looked for only in that scope
    ScrollTrigger.defaults({
      scroller: document.getElementById("screen") ?? "#screen",
    });
    // after a stalled frame (a busy phone, another tab) the animation catches up to where it should be, it does not crawl
    gsap.ticker.lagSmoothing(0);
    ready = true;
  }
  return gsap;
}

/** True when the guest has asked for less motion: every section then shows its finished state with no animation. */
export function reduced() {
  return (
    typeof matchMedia !== "undefined" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Sent by the Opening when its names have landed in Welcome; Welcome then unfolds its invitation. */
export const UNFOLD_EVENT = "shoreline:unfold";
