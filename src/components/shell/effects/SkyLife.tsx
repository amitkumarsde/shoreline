import { type PetalSpec, Petals } from "./Petals";

// Over the whole invitation: a gentle rain of flower petals. (Birds and clouds are part of the shared background.)
// CSS only (transforms), hidden for guests who prefer less motion.
const RAIN: PetalSpec[] = [
  {
    left: 5,
    delay: 0,
    dur: 16,
    size: 0.8,
    kind: "blush",
    amp: 9,
    swing: 5.4,
    turn: 8,
  },
  {
    left: 14,
    delay: 6.5,
    dur: 19,
    size: 0.65,
    kind: "white",
    amp: 7,
    swing: 6.8,
    turn: 10,
  },
  {
    left: 23,
    delay: 3,
    dur: 15,
    size: 0.9,
    kind: "peach",
    amp: 12,
    swing: 5.9,
    turn: 7,
  },
  {
    left: 33,
    delay: 10,
    dur: 18,
    size: 0.7,
    kind: "blush",
    amp: 8,
    swing: 7.2,
    turn: 9.5,
  },
  {
    left: 42,
    delay: 1.5,
    dur: 17,
    size: 0.6,
    kind: "lavender",
    amp: 10,
    swing: 6.1,
    turn: 11,
  },
  {
    left: 51,
    delay: 8,
    dur: 14.5,
    size: 0.85,
    kind: "blush",
    amp: 11,
    swing: 5.2,
    turn: 7.5,
  },
  {
    left: 59,
    delay: 4.5,
    dur: 20,
    size: 0.7,
    kind: "white",
    amp: 9,
    swing: 7.6,
    turn: 12,
  },
  {
    left: 67,
    delay: 12,
    dur: 16.5,
    size: 0.8,
    kind: "peach",
    amp: 13,
    swing: 6.4,
    turn: 8.5,
  },
  {
    left: 76,
    delay: 2.5,
    dur: 18.5,
    size: 0.65,
    kind: "blush",
    amp: 7,
    swing: 5.7,
    turn: 10.5,
  },
  {
    left: 85,
    delay: 9,
    dur: 15.5,
    size: 0.9,
    kind: "gold",
    amp: 10,
    swing: 6.9,
    turn: 9,
  },
  {
    left: 93,
    delay: 5.5,
    dur: 17.5,
    size: 0.75,
    kind: "blush",
    amp: 8,
    swing: 6.2,
    turn: 7.8,
  },
];

export function SkyLife() {
  return (
    <div className="fx-sky" aria-hidden="true">
      <Petals items={RAIN} />
    </div>
  );
}
