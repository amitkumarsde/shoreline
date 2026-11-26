// The petals used in the Countdown hourglass. Same shape and soft look as the falling petals in Welcome,
// in the colours of the Welcome arch: blush, white, peach, lavender, sage and a touch of gold.

export const SPRITE = 36;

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

/** How often each colour appears. */
export const MIX: [Kind, number][] = [
  ["blush", 0.3],
  ["white", 0.22],
  ["peach", 0.18],
  ["sage", 0.12],
  ["lavender", 0.1],
  ["gold", 0.08],
];

// The petal outline of the Welcome petals (24 x 34).
const PETAL = "M12 33C3 26 1 15 5 7c3-6 11-8 14-2 4 7 2 19-7 28Z";

/** A small seeded random generator, so the pile looks the same on every visit. */
export function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickKind(r: () => number): Kind {
  let v = r();
  for (const [k, w] of MIX) {
    if (v < w) return k;
    v -= w;
  }
  return "blush";
}

/** One small picture per colour, drawn at `scale` pixels per unit (SPRITE units square, centred). */
export function makeSprites(scale: number) {
  const path = new Path2D(PETAL);
  const out = {} as Record<Kind, HTMLCanvasElement>;
  for (const [kind] of MIX) {
    const [base, light, edge] = TONES[kind];
    const c = document.createElement("canvas");
    c.width = c.height = Math.ceil(SPRITE * scale);
    const g = c.getContext("2d");
    if (g) {
      g.scale(c.width / SPRITE, c.width / SPRITE);
      g.translate(SPRITE / 2, SPRITE / 2);
      g.scale(0.8, 0.8);
      g.translate(-12, -17);
      const gr = g.createRadialGradient(11, 27, 0, 11, 27, 24);
      gr.addColorStop(0, base);
      gr.addColorStop(0.35, light);
      gr.addColorStop(1, edge);
      g.shadowColor = "rgba(120,96,60,0.3)";
      g.shadowBlur = 1.6;
      g.shadowOffsetX = -0.6;
      g.shadowOffsetY = 1;
      g.fillStyle = gr;
      g.fill(path);
    }
    out[kind] = c;
  }
  return out;
}
