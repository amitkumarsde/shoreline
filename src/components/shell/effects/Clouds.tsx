export type CloudSpec = {
  id: string;
  way: "ltr" | "rtl";
  edge: number;
  w: number;
  h: number;
  o: number;
  dur: number;
  delay: number;
  anchor?: "top" | "bottom";
};

// Full overlapping cloud bank that hides the horizontal join between sections.
const SEAM_BANK: CloudSpec[] = [
  { id: "sb1", way: "ltr", edge: -5.5, w: 88, h: 10, o: 0.98, dur: 76, delay: 8 },
  { id: "sb2", way: "rtl", edge: -4.2, w: 76, h: 9, o: 0.96, dur: 88, delay: 32 },
  { id: "sb3", way: "ltr", edge: -3.0, w: 94, h: 10.5, o: 1, dur: 94, delay: 54 },
  { id: "sb4", way: "rtl", edge: -1.8, w: 72, h: 8.5, o: 0.94, dur: 82, delay: 18 },
  { id: "sb5", way: "ltr", edge: -0.6, w: 84, h: 9.5, o: 0.92, dur: 104, delay: 68 },
  { id: "sb6", way: "rtl", edge: 1.2, w: 68, h: 8, o: 0.88, dur: 96, delay: 44 },
  { id: "sb7", way: "ltr", edge: 3.0, w: 78, h: 8.5, o: 0.82, dur: 112, delay: 84 },
  { id: "sb8", way: "rtl", edge: 4.8, w: 64, h: 7.5, o: 0.76, dur: 120, delay: 26 },
];

/** Shared drifting cloud layer used across sections. */
export function Clouds({
  clouds,
  className = "fx-cloud",
}: {
  clouds: readonly CloudSpec[];
  className?: string;
}) {
  return (
    <>
      {clouds.map((c) => {
        const anchor = c.anchor ?? "top";
        return (
          <span
            key={c.id}
            className={`${className} ${className}-${c.way}`}
            aria-hidden="true"
            style={{
              [anchor]: `${c.edge}cqh`,
              ["--w" as string]: `${c.w}cqw`,
              ["--h" as string]: `${c.h}cqh`,
              opacity: c.o,
              animationDuration: `${c.dur}s`,
              animationDelay: `-${c.delay}s`,
            }}
          />
        );
      })}
    </>
  );
}

/** Full multi-layered cloud bank that completely masks a section boundary. */
export function CloudBank({
  anchor = "top",
  reverse = false,
  className = "fx-cloud",
}: {
  anchor?: "top" | "bottom";
  reverse?: boolean;
  className?: string;
}) {
  const bank = SEAM_BANK.map((c) => ({
    ...c,
    anchor,
    way: reverse ? (c.way === "ltr" ? "rtl" : "ltr") : c.way,
  }));
  return <Clouds clouds={bank} className={className} />;
}
