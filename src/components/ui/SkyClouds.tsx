// Soft clouds drifting along the top of the sky. Part of the one shared background.
const TOP_CLOUDS = [
  { id: "tc1", top: -1.5, w: 68, h: 7.5, o: 0.58, dur: 52, delay: 6 },
  { id: "tc2", top: 1.2, w: 82, h: 8.5, o: 0.5, dur: 66, delay: 24 },
  { id: "tc3", top: 3.8, w: 60, h: 6.5, o: 0.44, dur: 58, delay: 41 },
  { id: "tc4", top: 0.2, w: 74, h: 7.8, o: 0.52, dur: 74, delay: 56 },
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
