// Ways to turn an AI image into a clean transparent object. All work on raw pixel buffers.

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const clamp = (v) => (v < 0 ? 0 : v > 255 ? 255 : v);
const lum = (d, i, c) => (d[i * c] + d[i * c + 1] + d[i * c + 2]) / 3;
const spread = (d, i, c) =>
  Math.max(d[i * c], d[i * c + 1], d[i * c + 2]) -
  Math.min(d[i * c], d[i * c + 1], d[i * c + 2]);

/** What kind of background the image has: real transparency, a painted checkerboard, or solid black/white. */
export function backgroundKind(d, w, h, c) {
  if (c === 4) {
    let clear = 0;
    for (let i = 3; i < d.length; i += 36) if (d[i] < 16) clear++;
    if (clear > (w * h) / 9 / 20) return "alpha";
  }
  // a checkerboard shows both near-white and mid-grey neutral pixels around the whole outline
  let white = 0;
  let grey = 0;
  const edge = [];
  for (let x = 0; x < w; x++) edge.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) edge.push(y * w, y * w + w - 1);
  for (const i of edge) {
    if (spread(d, i, c) > 8) continue;
    const v = lum(d, i, c);
    if (v > 245) white++;
    else if (v > 185 && v < 225) grey++;
  }
  if (white > edge.length * 0.06 && grey > edge.length * 0.06) return "checker";
  const corners = [0, w - 1, (h - 1) * w, h * w - 1].map((i) => lum(d, i, c));
  return corners.reduce((s, v) => s + v, 0) / 4 > 127 ? "white" : "black";
}

/** Solid black or white background: alpha from distance to it, edge colours un-mixed. */
export function cutSolid(d, w, h, c, bg) {
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const [r, g, b] = [d[i * c], d[i * c + 1], d[i * c + 2]];
    const dist = bg === "black" ? Math.max(r, g, b) : 255 - Math.min(r, g, b);
    const a = bg === "black" ? smooth(10, 70, dist) : smooth(34, 96, dist);
    const k = bg === "black" ? 0 : 255;
    const un = (v) => (a > 0.02 ? clamp((v - k * (1 - a)) / a) : 0);
    out.set([un(r), un(g), un(b), Math.round(a * 255)], i * 4);
  }
  return out;
}

/** Painted checkerboard: flood from the edges through light neutral pixels; only that area becomes clear.
 *  With `everywhere`, every light neutral pixel goes (for see-through glass, where checkers hide inside). */
export function cutChecker(d, w, h, c, everywhere = false) {
  const isBg = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++)
    if (spread(d, i, c) < 12 && lum(d, i, c) >= 186) isBg[i] = 1;
  const clear = everywhere ? Uint8Array.from(isBg) : new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (!everywhere && stack.length) {
    const i = stack.pop();
    if (clear[i] || !isBg[i]) continue;
    clear[i] = 1;
    const x = i % w;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (i >= w) stack.push(i - w);
    if (i < w * (h - 1)) stack.push(i + w);
  }
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++)
    out.set([d[i * c], d[i * c + 1], d[i * c + 2], clear[i] ? 0 : 255], i * 4);
  return out;
}

/** Keeps the file's own transparency. */
export function keepAlpha(d, w, h, c) {
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++)
    out.set(
      [d[i * c], d[i * c + 1], d[i * c + 2], c === 4 ? d[i * c + 3] : 255],
      i * 4,
    );
  return out;
}

/** Hides the small AI sparkle mark near the bottom-right corner. */
export function clearMark(rgba, w, h) {
  for (let y = Math.round(h * 0.94); y < h; y++)
    for (let x = Math.round(w * 0.9); x < w; x++) rgba[(y * w + x) * 4 + 3] = 0;
}

/** Removes small floating fragments (left-over reflections or checker bits); large shapes stay. */
export function removeSpecks(rgba, w, h, minFraction = 0.008) {
  const seen = new Uint8Array(w * h);
  const min = w * h * minFraction;
  for (let start = 0; start < w * h; start++) {
    if (seen[start] || rgba[start * 4 + 3] < 40) continue;
    const stack = [start];
    const members = [];
    seen[start] = 1;
    while (stack.length) {
      const i = stack.pop();
      members.push(i);
      const x = i % w;
      for (const j of [
        x > 0 ? i - 1 : -1,
        x < w - 1 ? i + 1 : -1,
        i >= w ? i - w : -1,
        i < w * (h - 1) ? i + w : -1,
      ]) {
        if (j < 0 || seen[j] || rgba[j * 4 + 3] < 40) continue;
        seen[j] = 1;
        stack.push(j);
      }
    }
    if (members.length < min) for (const i of members) rgba[i * 4 + 3] = 0;
  }
}

/** Clears the glass: pale neutral leftovers between the posts, plus the glass lips and neck bits. */
export function clearGlass(rgba, d, w, h, c) {
  const rects = [
    [0.24, 0.145, 0.45, 0.23],
    [0.55, 0.145, 0.76, 0.23],
    [0.24, 0.45, 0.45, 0.57],
    [0.55, 0.45, 0.76, 0.57],
    [0.24, 0.8, 0.45, 0.855],
    [0.55, 0.8, 0.76, 0.855],
  ];
  for (const [x0, y0, x1, y1] of rects)
    for (let y = Math.round(h * y0); y < Math.round(h * y1); y++)
      for (let x = Math.round(w * x0); x < Math.round(w * x1); x++)
        rgba[(y * w + x) * 4 + 3] = 0;
  for (let y = Math.round(h * 0.16); y < Math.round(h * 0.855); y++) {
    for (let x = Math.round(w * 0.24); x < Math.round(w * 0.76); x++) {
      if (x > w * 0.46 && x < w * 0.54) continue;
      const i = y * w + x;
      if (spread(d, i, c) < 30 && lum(d, i, c) >= 150) rgba[i * 4 + 3] = 0;
    }
  }
}
