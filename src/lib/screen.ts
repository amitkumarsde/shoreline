// The phone screen element (app/layout.tsx). It, not the window, is what scrolls.
export const SCREEN_ID = "screen";

export function getScreen(): HTMLElement | null {
  return typeof document === "undefined"
    ? null
    : document.getElementById(SCREEN_ID);
}
