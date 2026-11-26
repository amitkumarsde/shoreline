// Tiny gold stars that twinkle in and out, scattered behind a section's content. Pure CSS.
const STARS = [
  { x: 12, y: 8, s: 0.8, d: 0, t: 4.6 },
  { x: 86, y: 13, s: 0.6, d: 1.4, t: 5.2 },
  { x: 24, y: 27, s: 0.5, d: 2.6, t: 4.2 },
  { x: 92, y: 36, s: 0.9, d: 0.8, t: 5.8 },
  { x: 7, y: 48, s: 0.6, d: 3.2, t: 4.8 },
  { x: 78, y: 55, s: 0.5, d: 2, t: 4.4 },
  { x: 18, y: 66, s: 0.8, d: 1, t: 5.4 },
  { x: 90, y: 74, s: 0.6, d: 3.6, t: 4.6 },
  { x: 40, y: 84, s: 0.5, d: 0.4, t: 5 },
  { x: 70, y: 92, s: 0.8, d: 2.2, t: 5.6 },
];

export function Sparkles({ flip = false }: { flip?: boolean }) {
  return (
    <div className="fx-sparkles" aria-hidden="true">
      {STARS.map((p) => (
        <span
          key={`${p.x}-${p.y}`}
          className="fx-sparkle"
          style={{
            left: `${flip ? 100 - p.x : p.x}%`,
            top: `${p.y}%`,
            width: `${p.s}rem`,
            height: `${p.s}rem`,
            animationDelay: `${p.d}s`,
            animationDuration: `${p.t}s`,
          }}
        />
      ))}
    </div>
  );
}
