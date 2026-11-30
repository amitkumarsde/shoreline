// Petal colours, the colours of the Welcome arch: blush, white, peach, lavender, sage and a touch of gold.

export type Kind = "blush" | "white" | "peach" | "lavender" | "sage" | "gold";

/** base (near the stem), light (the soft glow across the middle), edge */
type Tone = [base: string, light: string, edge: string];

export const TONES: Record<Kind, Tone> = {
  blush: ["#f3a9bb", "#fff0f3", "#f4c3cf"],
  white: ["#f6e7b8", "#fffdf7", "#f3eee6"],
  peach: ["#f6b48c", "#fff3ea", "#f7cfb7"],
  lavender: ["#b7a5df", "#f6f2ff", "#cfc4ec"],
  sage: ["#9cc4b0", "#f2faf6", "#bcd8ca"],
  gold: ["#e9cf8d", "#fffaf0", "#f0e0b0"],
};
