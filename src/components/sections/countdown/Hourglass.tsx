import Image from "next/image";
import type { ReactNode } from "react";
import glass from "@/assets/hourglass_glass.webp";

// The hourglass: the supplied glass picture (gold rim, base, glossy walls) on top, and in code behind it the marble
// plinth, the glittering sand above and below, a thin stream through the neck, a starfish, a shell and pearls.
// Drawing units are the glass picture's own pixels (848 x 1264); the box shows x 100-748, y 150-1230.
// Children (the numbers and flowers) sit over everything.
const CLIP =
  "M218 248L216 256L213 264L211 272L209 280L207 288L206 296L218 304L214 312L214 320L214 328L216 336L216 344L218 352L220 360L225 368L212 376L216 384L233 392L237 400L240 408L244 416L248 424L252 432L257 440L262 448L268 456L274 464L279 472L285 480L292 488L298 496L304 504L312 512L319 520L326 528L334 536L342 544L349 552L357 560L366 568L374 576L382 584L389 592L395 600L400 608L404 616L405 624L404 632L402 640L399 648L394 656L380 664L371 672L362 680L352 688L344 696L336 704L326 712L320 720L311 728L304 736L298 744L282 752L276 760L268 768L263 776L268 784L251 792L245 800L253 808L248 816L244 824L240 832L236 840L233 848L230 856L227 864L222 872L218 880L215 888L212 896L203 904L202 912L206 920L208 928L213 936L214 944L215 952L214 960L216 968L218 976L222 984L226 992L229 1000L236 1008L242 1016L252 1038Q424 1054 596 1038L620 1016L612 1008L617 1000L621 992L624 984L627 976L630 968L632 960L634 952L635 944L639 936L640 928L647 920L650 912L650 904L648 896L646 888L644 880L641 872L638 864L619 856L616 848L627 840L623 832L619 824L614 816L609 808L604 800L598 792L592 784L585 776L578 768L567 760L561 752L554 744L546 736L534 728L526 720L519 712L511 704L503 696L495 688L486 680L478 672L468 664L460 656L453 648L448 640L444 632L442 624L444 616L448 608L453 600L460 592L466 584L473 576L480 568L488 560L496 552L505 544L514 536L525 528L533 520L540 512L547 504L554 496L560 488L566 480L570 472L575 464L580 456L585 448L590 440L596 432L600 424L604 416L608 408L612 400L616 392L619 384L622 376L625 368L628 360L642 352L644 344L638 336L640 328L636 320L630 312L629 304L642 296L642 288L640 280L638 272L636 264L634 256L631 248Z";

// The inside width of the glass at each height, read from CLIP. The sand is measured by the area you see on screen,
// so equal amounts of sand look equal in both bulbs: the narrow neck drains fast at the end, the wide bowl fills slowly.
const SIDES = (() => {
  const left: [number, number][] = [];
  const right: [number, number][] = [];
  for (const m of CLIP.matchAll(/[ML](\d+) (\d+)/g)) {
    (Number(m[1]) < 424 ? left : right).push([Number(m[2]), Number(m[1])]);
  }
  const byY = (a: [number, number], b: [number, number]) => a[0] - b[0];
  return [left.sort(byY), right.sort(byY)];
})();
const xAt = (side: [number, number][], y: number) => {
  const i = side.findIndex(([sy]) => sy >= y);
  if (i <= 0) return side[Math.max(i, 0)][1];
  const [y0, x0] = side[i - 1];
  const [y1, x1] = side[i];
  return x0 + ((x1 - x0) * (y - y0)) / (y1 - y0);
};
const width = (y: number) => xAt(SIDES[1], y) - xAt(SIDES[0], y);
/** The height reached when `amount` of sand (in screen area) is poured in, filling up from `bottom`. */
function levelFor(amount: number, bottom: number) {
  let filled = 0;
  let y = bottom;
  while (filled < amount && y > 0) {
    filled += width(y) * 2;
    y -= 2;
  }
  return y;
}
// One amount of sand shared by the two bulbs: exactly what fills the top bulb from the neck (640) up to its full line
// (430, just under the days). The lower bowl fills with the same amount from the line where its sand covers the back
// gold border (1024), so 100% looks the same in both. At rest the top holds 80% and the bottom 20%; over the last 80
// days it all runs down.
const NECK = 640;
const FLOOR = 1024;
const ALL = (() => {
  let a = 0;
  for (let y = NECK; y > 430; y -= 2) a += width(y) * 2;
  return a;
})();
const AT_REST = { top: 0.8, bottom: 0.2 };
const REST_LEVEL = levelFor(AT_REST.bottom * ALL, FLOOR); // where the starfish and shells lie

const GRAINS = Array.from({ length: 24 }, (_, i) => i);
const SPARKS: [number, number, number][] = [
  [330, 470, 0],
  [390, 520, 1.1],
  [424, 560, 0.5],
  [470, 495, 1.7],
  [510, 455, 2.2],
  [360, 440, 0.8],
  [492, 545, 1.4],
  [270, 1018, 2],
  [350, 1003, 0.9],
  [470, 1018, 1.6],
  [560, 1020, 0.4],
  [520, 993, 1.9],
];
// uneven glitter, so the sand does not look printed
const GLITTER: [number, number, number, string, number][] = [
  [4, 6, 1.4, "#fff", 0.95],
  [17, 3, 0.8, "#d4af68", 0.7],
  [31, 11, 1.1, "#fff7de", 0.9],
  [43, 5, 0.7, "#ecd197", 0.8],
  [9, 21, 0.9, "#fff", 0.8],
  [24, 17, 1.7, "#fff", 0.9],
  [38, 24, 0.8, "#d4af68", 0.6],
  [47, 19, 1.2, "#fff7de", 0.85],
  [3, 34, 1, "#ecd197", 0.7],
  [14, 41, 1.5, "#fff", 0.95],
  [27, 33, 0.7, "#fff", 0.6],
  [35, 44, 1.1, "#d4af68", 0.65],
  [45, 37, 0.9, "#fff7de", 0.8],
  [21, 28, 0.6, "#ecd197", 0.7],
  [11, 13, 0.7, "#fff", 0.6],
];

export function Hourglass({
  done,
  progress,
  children,
}: {
  done: boolean;
  /** 0 = 80 or more days left (top 80%, bottom 20%), 1 = the wedding day (top empty, bottom full) */
  progress: number;
  children?: ReactNode;
}) {
  const p = Math.min(1, Math.max(0, progress));
  const moved = AT_REST.top * p; // the share of all the sand that has run down so far
  const t = levelFor((AT_REST.top - moved) * ALL, NECK); // top sand surface
  const dish = Math.min(26, NECK - t);
  const top = `M180 ${t}C300 ${t + dish} 548 ${t + dish} 668 ${t}V${NECK}H180Z`;
  const b = levelFor((AT_REST.bottom + moved) * ALL, FLOOR); // bottom bed, at the walls
  // the bed of the lower bowl at its current level (the same shape as the resting bed, raised)
  const bed = `M180 ${b}C250 ${b - 4} 330 ${b - 14} 384 ${b - 32}C406 ${b - 40} 416 ${b - 50} 424 ${b - 54}C432 ${b - 50} 442 ${b - 40} 464 ${b - 32}C518 ${b - 14} 598 ${b - 4} 668 ${b}V1110H180Z`;
  return (
    <div className={`c-stage${done ? " is-done" : ""}`}>
      <svg
        className="c-glass"
        viewBox="100 150 648 1080"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="hg-sand" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fdf4df" />
            <stop offset=".5" stopColor="#f3e0b5" />
            <stop offset="1" stopColor="#e4c88f" />
          </linearGradient>
          <radialGradient id="hg-sandlight" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#fffaf0" stopOpacity=".9" />
            <stop offset="1" stopColor="#fffaf0" stopOpacity="0" />
          </radialGradient>
          <pattern
            id="hg-glitter"
            width="50"
            height="50"
            patternUnits="userSpaceOnUse"
          >
            {GLITTER.map(([x, y, r, c, o]) => (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r={r}
                fill={c}
                opacity={o}
              />
            ))}
          </pattern>
          <linearGradient id="hg-plinthside" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".55" stopColor="#f8f6f2" />
            <stop offset="1" stopColor="#f0ede7" />
          </linearGradient>
          <radialGradient id="hg-plinthtop" cx=".5" cy=".25" r=".75">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".65" stopColor="#f8f6f2" />
            <stop offset="1" stopColor="#f0ede7" />
          </radialGradient>
          <radialGradient id="hg-pearl" cx=".35" cy=".3" r=".8">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".7" stopColor="#efe9e4" />
            <stop offset="1" stopColor="#cfc4bd" />
          </radialGradient>
          <linearGradient id="hg-shell" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fffdf8" />
            <stop offset="1" stopColor="#efe1cc" />
          </linearGradient>
          <linearGradient id="hg-streamfill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f7e6bc" />
            <stop offset="1" stopColor="#e2c081" />
          </linearGradient>
          <linearGradient id="hg-thread" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f3dca8" stopOpacity="0" />
            <stop offset=".12" stopColor="#f3dca8" stopOpacity=".85" />
            <stop offset=".8" stopColor="#e6c98c" stopOpacity=".7" />
            <stop offset="1" stopColor="#e6c98c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hg-roundshade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#8a6a2c" stopOpacity=".42" />
            <stop offset=".2" stopColor="#8a6a2c" stopOpacity=".1" />
            <stop offset=".5" stopColor="#8a6a2c" stopOpacity="0" />
            <stop offset=".8" stopColor="#8a6a2c" stopOpacity=".1" />
            <stop offset="1" stopColor="#8a6a2c" stopOpacity=".42" />
          </linearGradient>
          <linearGradient id="hg-star" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#f8e2b6" />
            <stop offset="1" stopColor="#e7c389" />
          </linearGradient>
          <linearGradient id="hg-sky-reflect" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#b2d6ee" stopOpacity=".18" />
            <stop offset=".45" stopColor="#b2d6ee" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hg-sheen" x1="0" x2="1" y1="0" y2=".18">
            <stop offset=".2" stopColor="#ffffff" stopOpacity="0" />
            <stop offset=".32" stopColor="#ffffff" stopOpacity=".7" />
            <stop offset=".44" stopColor="#ffffff" stopOpacity="0" />
            <stop offset=".6" stopColor="#ffffff" stopOpacity="0" />
            <stop offset=".7" stopColor="#ffffff" stopOpacity=".52" />
            <stop offset=".8" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <filter id="hg-marble" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.0045 0.03"
              numOctaves="4"
              seed="11"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.58 0 0 0 0 0.56 0 0 0 0 0.54 1 0 0 0 0"
            />
            <feComponentTransfer>
              <feFuncA
                type="table"
                tableValues="0 0 0.05 0.34 0.05 0 0 0.04 0.28 0.04 0 0"
              />
            </feComponentTransfer>
          </filter>
          {/* the inside of the lower bowl, down to the inner edge of the front gold border */}
          <clipPath id="hg-bowl">
            <path d="M392 664L332 712L292 752L262 800L240 848L224 896L214 944L228 996L246 1024L256 1048L258 1057Q424 1086 590 1057L594 1048L604 1024L622 996L638 944L630 896L616 848L594 800L564 752L524 712L456 664Z" />
          </clipPath>
          <linearGradient id="hg-glasshaze" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".5" />
            <stop offset=".18" stopColor="#ffffff" stopOpacity=".12" />
            <stop offset=".5" stopColor="#ffffff" stopOpacity="0" />
            <stop offset=".82" stopColor="#ffffff" stopOpacity=".12" />
            <stop offset="1" stopColor="#ffffff" stopOpacity=".5" />
          </linearGradient>
          <clipPath id="hg-base-clip">
            <path d="M118 1090A306 40 0 0 1 730 1090V1170A306 40 0 0 1 118 1170Z" />
          </clipPath>
          <filter id="hg-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <clipPath id="hg-clip">
            <path d={CLIP} />
          </clipPath>
        </defs>

        {/* white round marble base: the hourglass stands on its top face */}
        <ellipse
          cx="424"
          cy="1208"
          rx="326"
          ry="16"
          fill="#4b5d70"
          opacity=".34"
          filter="url(#hg-soft)"
        />
        <path
          d="M118 1090V1170A306 40 0 0 0 730 1170V1090Z"
          fill="url(#hg-plinthside)"
        />
        <ellipse
          cx="424"
          cy="1090"
          rx="306"
          ry="40"
          fill="url(#hg-plinthtop)"
        />
        <g clipPath="url(#hg-base-clip)">
          <rect
            x="118"
            y="1050"
            width="612"
            height="160"
            filter="url(#hg-marble)"
          />
          <rect
            x="118"
            y="1050"
            width="612"
            height="160"
            fill="url(#hg-sky-reflect)"
          />
          <rect
            x="118"
            y="1050"
            width="612"
            height="160"
            fill="url(#hg-sheen)"
          />
        </g>
        <path
          d="M118 1090V1170A306 40 0 0 0 730 1170V1090"
          fill="none"
          stroke="rgb(185 178 170 / 0.55)"
          strokeWidth="2"
        />
        <ellipse
          cx="424"
          cy="1090"
          rx="306"
          ry="40"
          fill="none"
          stroke="rgb(185 178 170 / 0.45)"
          strokeWidth="2"
        />
        <ellipse
          cx="424"
          cy="1096"
          rx="240"
          ry="18"
          fill="#4b5d70"
          opacity=".26"
          filter="url(#hg-soft)"
        />
      </svg>
      <Image
        src={glass}
        alt=""
        className="c-glass-img"
        sizes="(min-width: 600px) 340px, 92vw"
        priority
      />
      {/* the sand of the upper bulb and the falling stream, behind the glass picture and inside its walls */}
      <svg
        className="c-glass c-sand"
        viewBox="100 150 648 1080"
        aria-hidden="true"
        focusable="false"
      >
        <g clipPath="url(#hg-clip)">
          <path d={top} fill="url(#hg-sand)" />
          <path d={top} fill="url(#hg-glitter)" />
          <path d={top} fill="url(#hg-roundshade)" />
          <ellipse
            cx="424"
            cy={t + 32}
            rx="200"
            ry="40"
            fill="url(#hg-sandlight)"
          />
          <ellipse
            className="c-dimple"
            cx="424"
            cy={t + 78}
            visibility={t + 78 < NECK - 12 ? "visible" : "hidden"}
            rx="40"
            ry="7"
            fill="#d9bb7e"
            opacity=".5"
          />
          <path
            className="c-thread"
            d="M424 636C423 720 425.5 810 424 950"
            fill="none"
            stroke="url(#hg-thread)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            className="c-stream"
            d="M424 640C423 724 425.5 812 424 948"
            fill="none"
            stroke="#f6e3b4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="7 15"
          />
          {GRAINS.map((n) => (
            <circle
              key={n}
              className="c-grain"
              cx={424 + ((n * 5) % 5) - 2}
              cy="636"
              r={1.4 + (n % 3) * 0.5}
              fill={n % 2 ? "#ecd197" : "#f7e6bc"}
              style={{
                animationDelay: `${(n * 0.083) % 2}s`,
                animationDuration: `${1.5 + (n % 4) * 0.2}s`,
              }}
            />
          ))}
          {SPARKS.map(([x, y, d]) => (
            <circle
              key={`${x}-${y}`}
              className="c-spark"
              cx={x}
              cy={y}
              r="2.6"
              fill="#fffdf2"
              style={{ animationDelay: `${d}s` }}
            />
          ))}
          {/* the glass in front of the sand: a soft bright inner edge */}
          <path
            d={CLIP}
            fill="none"
            stroke="#ffffff"
            strokeWidth="10"
            strokeOpacity=".28"
            filter="url(#hg-soft)"
          />
          {/* the sand darkens a little where it meets the glass, so it looks to fill the inside of it */}
          <path
            d={CLIP}
            fill="none"
            stroke="#a8842f"
            strokeWidth="22"
            strokeOpacity=".28"
            filter="url(#hg-soft)"
          />
        </g>
      </svg>
      {/* the sand in the lower bowl: in front of the glass picture, so it covers the back gold border as real sand would,
          and cut off at the front gold border, which stays in front of it. A haze and a sheen keep it behind the glass. */}
      <svg
        className="c-glass c-sand-front"
        viewBox="100 150 648 1080"
        aria-hidden="true"
        focusable="false"
      >
        <g clipPath="url(#hg-bowl)">
          <path d={bed} fill="url(#hg-sand)" />
          <path d={bed} fill="url(#hg-glitter)" />
          <path d={bed} fill="url(#hg-roundshade)" />
          {/* the starfish, shell and pearls rest on the bed and slowly vanish under the sand as it rises */}
          <g opacity={Math.max(0, Math.min(1, 1 - (REST_LEVEL - b) / 50))}>
            {/* soft shadows where the starfish, shell and pearls sink into the sand */}
            <g fill="#9c7a3c" opacity=".3" filter="url(#hg-soft)">
              <ellipse cx="322" cy="1022" rx="40" ry="8" />
              <ellipse cx="502" cy="1030" rx="40" ry="7" />
              <ellipse cx="410" cy="1030" rx="18" ry="5" />
              <ellipse cx="549" cy="1033" rx="9" ry="3" />
            </g>
            {/* starfish, scallop shell and pearls resting on the heap */}
            <g transform="translate(318 992) rotate(-14) scale(3.7)">
              <path
                d="M0 -11.2C0.9 -11.2 1 -5.1 2.8 -3.8C4.5 -2.5 10.4 -4.3 10.7 -3.5C10.9 -2.6 5.1 -0.6 4.5 1.5C3.8 3.5 7.3 8.5 6.6 9.1C5.8 9.6 2.2 4.7 0 4.7C-2.2 4.7 -5.8 9.6 -6.6 9.1C-7.3 8.5 -3.8 3.5 -4.5 1.5C-5.1 -0.6 -10.9 -2.6 -10.7 -3.5C-10.4 -4.3 -4.5 -2.5 -2.8 -3.8C-1 -5.1 -0.9 -11.2 0 -11.2Z"
                fill="url(#hg-star)"
                stroke="#c99f5e"
                strokeWidth=".4"
                strokeLinejoin="round"
              />
              <path
                d="M0 0L0 -8.6M0 0L8.2 -2.7M0 0L5.1 7M0 0L-5.1 7M0 0L-8.2 -2.7"
                stroke="#c99f5e"
                strokeOpacity=".55"
                strokeWidth=".35"
                strokeLinecap="round"
                fill="none"
              />
            </g>
            <g transform="translate(500 998) rotate(8) scale(2.9)">
              <path
                d="M-14.1 4.9C-14.3 4.3 -15.6 2.1 -15.1 1.3C-14.7 0.6 -12.2 1.1 -11.6 0.3C-10.9 -0.5 -12 -2.9 -11.3 -3.5C-10.7 -4 -8.5 -2.7 -7.6 -3.2C-6.7 -3.7 -6.9 -6.3 -6 -6.6C-5.2 -6.9 -3.6 -4.9 -2.6 -5.1C-1.6 -5.2 -0.9 -7.7 0 -7.7C0.9 -7.7 1.6 -5.2 2.6 -5.1C3.6 -4.9 5.2 -6.9 6 -6.6C6.9 -6.3 6.7 -3.7 7.6 -3.2C8.5 -2.7 10.7 -4 11.3 -3.5C12 -2.9 10.9 -0.5 11.6 0.3C12.2 1.1 14.7 0.6 15.1 1.3C15.6 2.1 14.3 4.3 14.1 4.9L3.2 10.5L4.6 12.1L-4.6 12.1L-3.2 10.5Z"
                fill="url(#hg-shell)"
                stroke="#d9c4a3"
                strokeWidth=".4"
                strokeLinejoin="round"
              />
              <path
                d="M0 9.5L-13.9 5M0 9.5L-11.4 0.4M0 9.5L-7.5 -3M0 9.5L-2.6 -4.9M0 9.5L2.6 -4.9M0 9.5L7.5 -3M0 9.5L11.4 0.4M0 9.5L13.9 5"
                stroke="#d3bb97"
                strokeWidth=".4"
                strokeLinecap="round"
                fill="none"
              />
            </g>
            <circle cx="408" cy="1012" r="17" fill="url(#hg-pearl)" />
            <circle cx="402" cy="1005" r="4.2" fill="#fff" />
            <circle cx="548" cy="1024" r="8" fill="url(#hg-pearl)" />
            <circle cx="545" cy="1021" r="2" fill="#fff" />
          </g>
          <ellipse
            className="c-splash"
            cx="424"
            cy={b - 52}
            rx="30"
            ry="7"
            fill="#fff8e4"
            opacity=".7"
          />
          <rect
            x="200"
            y="660"
            width="452"
            height="440"
            fill="url(#hg-glasshaze)"
          />
          <rect
            x="200"
            y="660"
            width="452"
            height="440"
            fill="url(#hg-sheen)"
            opacity=".35"
          />
          <path
            d="M392 664L332 712L292 752L262 800L240 848L224 896L214 944L228 996L246 1024L256 1048L258 1057Q424 1086 590 1057L594 1048L604 1024L622 996L638 944L630 896L616 848L594 800L564 752L524 712L456 664"
            fill="none"
            stroke="#a8842f"
            strokeWidth="20"
            strokeOpacity=".25"
            filter="url(#hg-soft)"
          />
        </g>
      </svg>
      {children}
    </div>
  );
}
