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

// Light drifting cloud bank that softens the horizontal join between sections.
const SEAM_BANK: CloudSpec[] = [
  {
    id: "sb1",
    way: "ltr",
    edge: -4.2,
    w: 78,
    h: 8,
    o: 0.52,
    dur: 80,
    delay: 8,
  },
  {
    id: "sb2",
    way: "rtl",
    edge: -2.4,
    w: 68,
    h: 7.5,
    o: 0.48,
    dur: 92,
    delay: 32,
  },
  {
    id: "sb3",
    way: "ltr",
    edge: -0.8,
    w: 82,
    h: 8.5,
    o: 0.56,
    dur: 98,
    delay: 54,
  },
  {
    id: "sb4",
    way: "rtl",
    edge: 1.4,
    w: 64,
    h: 7,
    o: 0.42,
    dur: 108,
    delay: 18,
  },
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
