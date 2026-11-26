// Fine paper and sand grain.

const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;

export const grain = svg(
  180,
  180,
  `<filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .32 0 0 0 0 .3 0 0 0 0 .26 0 0 0 .6 0"/></filter><rect width="180" height="180" filter="url(#n)"/>`,
);
