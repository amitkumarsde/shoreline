import Image from "next/image";
import type { ReactNode } from "react";
import glass from "@/assets/hourglass_glass.webp";

// The hourglass: the supplied glass picture (gold rim, base, glossy walls) on top, and in code behind it the marble
// plinth, the glittering sand above and below, a thin stream through the neck, a starfish, a shell and pearls.
// Drawing units are the glass picture's own pixels (848 x 1264); the box shows x 100-748, y 150-1230.
// Children (the numbers and flowers) sit over everything.
const CLIP =
  "M218 248L216 256L213 264L211 272L209 280L207 288L206 296L218 304L214 312L214 320L214 328L216 336L216 344L218 352L220 360L225 368L212 376L216 384L233 392L237 400L240 408L244 416L248 424L252 432L257 440L262 448L268 456L274 464L279 472L285 480L292 488L298 496L304 504L312 512L319 520L326 528L334 536L342 544L349 552L357 560L366 568L374 576L382 584L389 592L395 600L400 608L404 616L405 624L404 632L402 640L399 648L394 656L380 664L371 672L362 680L352 688L344 696L336 704L326 712L320 720L311 728L304 736L298 744L282 752L276 760L268 768L263 776L268 784L251 792L245 800L253 808L248 816L244 824L240 832L236 840L233 848L230 856L227 864L222 872L218 880L215 888L212 896L203 904L202 912L206 920L208 928L213 936L214 944L215 952L214 960L216 968L218 976L222 984L226 992L229 1000L236 1008L242 1016L252 1038Q424 1054 596 1038L620 1016L612 1008L617 1000L621 992L624 984L627 976L630 968L632 960L634 952L635 944L639 936L640 928L647 920L650 912L650 904L648 896L646 888L644 880L641 872L638 864L619 856L616 848L627 840L623 832L619 824L614 816L609 808L604 800L598 792L592 784L585 776L578 768L567 760L561 752L554 744L546 736L534 728L526 720L519 712L511 704L503 696L495 688L486 680L478 672L468 664L460 656L453 648L448 640L444 632L442 624L444 616L448 608L453 600L460 592L466 584L473 576L480 568L488 560L496 552L505 544L514 536L525 528L533 520L540 512L547 504L554 496L560 488L566 480L570 472L575 464L580 456L585 448L590 440L596 432L600 424L604 416L608 408L612 400L616 392L619 384L622 376L625 368L628 360L642 352L644 344L638 336L640 328L636 320L630 312L629 304L642 296L642 288L640 280L638 272L636 264L634 256L631 248Z";

const GRAINS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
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
  children,
}: {
  done: boolean;
  children?: ReactNode;
}) {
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
      {/* the sand, in front of the glass picture but inside its walls */}
      <svg
        className="c-glass c-sand"
        viewBox="100 150 648 1080"
        aria-hidden="true"
        focusable="false"
      >
        <g clipPath="url(#hg-clip)">
          <path
            d="M180 430C300 456 548 456 668 430V640H180Z"
            fill="url(#hg-sand)"
          />
          <path
            d="M180 430C300 456 548 456 668 430V640H180Z"
            fill="url(#hg-glitter)"
          />
          <ellipse
            cx="424"
            cy="462"
            rx="200"
            ry="40"
            fill="url(#hg-sandlight)"
          />
          <ellipse
            className="c-dimple"
            cx="424"
            cy="508"
            rx="40"
            ry="7"
            fill="#d9bb7e"
            opacity=".5"
          />
          <path
            d="M170 1040C250 1004 330 978 424 974C518 978 598 1004 678 1040V1068H170Z"
            fill="url(#hg-sand)"
          />
          <path
            d="M170 1040C250 1004 330 978 424 974C518 978 598 1004 678 1040V1068H170Z"
            fill="url(#hg-glitter)"
          />
          <ellipse
            className="c-splash"
            cx="424"
            cy="978"
            rx="38"
            ry="7"
            fill="#fff8e4"
            opacity=".7"
          />
          <path
            className="c-stream"
            d="M422 638H426L428 976H420Z"
            fill="url(#hg-streamfill)"
          />
          {GRAINS.map((n) => (
            <circle
              key={n}
              className="c-grain"
              cx={424 + ((n * 5) % 7) - 3}
              cy="636"
              r={2.2 + (n % 3) * 0.7}
              fill={n % 2 ? "#ecd197" : "#f7e6bc"}
              style={{
                animationDelay: `${(n * 0.29) % 2.4}s`,
                animationDuration: `${1.7 + (n % 4) * 0.28}s`,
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
            {/* the glass in front of the sand: a soft bright inner edge */}
            <path
              d={CLIP}
              fill="none"
              stroke="#ffffff"
              strokeWidth="16"
              strokeOpacity=".55"
              filter="url(#hg-soft)"
            />
          </g>
          <circle cx="408" cy="1012" r="17" fill="url(#hg-pearl)" />
          <circle cx="402" cy="1005" r="4.2" fill="#fff" />
          <circle cx="548" cy="1024" r="8" fill="url(#hg-pearl)" />
          <circle cx="545" cy="1021" r="2" fill="#fff" />
          {/* the glass in front of the sand: a soft bright inner edge */}
          <path
            d={CLIP}
            fill="none"
            stroke="#ffffff"
            strokeWidth="10"
            strokeOpacity=".28"
            filter="url(#hg-soft)"
          />
          {/* the glass in front of the sand: a soft bright inner edge */}
          <path
            d={CLIP}
            fill="none"
            stroke="#ffffff"
            strokeWidth="16"
            strokeOpacity=".55"
            filter="url(#hg-soft)"
          />
        </g>
      </svg>
      {children}
    </div>
  );
}
