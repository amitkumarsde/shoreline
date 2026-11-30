// A few soft petals drifting down, in the colours of the Welcome arch. Drawn in SVG, moved only with transform.
import { type Kind, TONES } from "@/lib/petals";

// Each petal falls straight down while it swings from side to side and turns, so its path is a curve;
// every petal has its own swing width, swing time and turning time, so none of them follow the same line.
export type PetalSpec = {
  left: number;
  delay: number;
  dur: number;
  size: number;
  kind: Kind;
  amp: number;
  swing: number;
  turn: number;
};
const PETALS: PetalSpec[] = [
  {
    left: 18,
    delay: 0,
    dur: 14,
    size: 0.9,
    kind: "blush",
    amp: 11,
    swing: 5.5,
    turn: 8,
  },
  {
    left: 62,
    delay: 5,
    dur: 17,
    size: 0.7,
    kind: "lavender",
    amp: 7,
    swing: 7.5,
    turn: 11,
  },
  {
    left: 84,
    delay: 9,
    dur: 15,
    size: 1,
    kind: "peach",
    amp: 14,
    swing: 6.2,
    turn: 6.5,
  },
];

export function Petals({ items = PETALS }: { items?: PetalSpec[] }) {
  return (
    <div className="fx-petals" aria-hidden="true">
      {items.map((p) => (
        <span
          key={p.left}
          className="fx-petal"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            scale: `${p.size}`,
          }}
        >
          <span
            className="fx-petal-sway"
            style={{
              ["--amp" as string]: `${p.amp}cqw`,
              animationDuration: `${p.swing}s`,
              animationDelay: `${-p.swing / 2}s`,
            }}
          >
            <svg
              className="fx-petal-spin"
              viewBox="0 0 24 34"
              style={{ animationDuration: `${p.turn}s` }}
              aria-hidden="true"
            >
              <defs>
                <radialGradient id={`pt${p.left}`} cx="45%" cy="80%" r="80%">
                  <stop offset="0" stopColor={TONES[p.kind][0]} />
                  <stop offset="0.35" stopColor={TONES[p.kind][1]} />
                  <stop offset="1" stopColor={TONES[p.kind][2]} />
                </radialGradient>
              </defs>
              <path
                d="M12 33C3 26 1 15 5 7c3-6 11-8 14-2 4 7 2 19-7 28Z"
                fill={`url(#pt${p.left})`}
              />
            </svg>
          </span>
        </span>
      ))}
    </div>
  );
}
