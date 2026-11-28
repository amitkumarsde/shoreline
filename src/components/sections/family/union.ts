// Where the twelve portraits end up: one arch over the knot. The two families meet at the top, bride and groom side by
// side at the very middle. x and y are percentages of the arch box. (A plain module, so the server can read it too.)
export const ORDER = [
  "l3",
  "l4",
  "l1",
  "l2",
  "l5",
  "l0",
  "r0",
  "r5",
  "r1",
  "r2",
  "r3",
  "r4",
];

export const UNION = ORDER.map((key, i) => {
  const ang = Math.PI * (1 - i / (ORDER.length - 1));
  return {
    key,
    x: 50 - 43 * Math.cos(Math.PI - ang),
    y: 100 - 80 * Math.sin(ang),
  };
});
