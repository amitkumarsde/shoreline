// Soft clouds drifting along the top of the sky. Part of the one shared background.
const TOP_CLOUDS = [
  { id: "tc1", top: 4, w: 56, h: 7.5, o: 0.85, dur: 24, delay: 4 },
  { id: "tc2", top: 9.5, w: 68, h: 8.5, o: 0.78, dur: 32, delay: 14 },
  { id: "tc3", top: 15, w: 52, h: 6.5, o: 0.72, dur: 28, delay: 22 },
  { id: "tc4", top: 6.5, w: 62, h: 7.8, o: 0.8, dur: 36, delay: 29 },
];

export function SkyClouds() {
  return (
    <div className="fx-top-clouds" aria-hidden="true">
      {TOP_CLOUDS.map((c) => (
        <span
          key={c.id}
          className="fx-cloud fx-cloud-rtl fx-top-cloud"
          style={{
            top: `${c.top}cqh`,
            ["--w" as string]: `${c.w}cqw`,
            ["--h" as string]: `${c.h}cqh`,
            opacity: c.o,
            animationDuration: `${c.dur}s`,
            animationDelay: `-${c.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
