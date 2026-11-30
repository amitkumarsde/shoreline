// Gold-foil ornaments drawn in code: a scallop-shell divider with fine hairlines, and a hairline with "&".
function GoldDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8f6b2e" />
        <stop offset="0.35" stopColor="#e7cf96" />
        <stop offset="0.55" stopColor="#b8924a" />
        <stop offset="0.8" stopColor="#f1dfae" />
        <stop offset="1" stopColor="#8f6b2e" />
      </linearGradient>
    </defs>
  );
}

// A scallop shell: a ribbed fan with a scalloped rim and two small ears at the hinge (48 x 42).
const SHELL_FAN =
  "M24 38L2.6 28.4Q1.6 23.5 5 21.4Q4.9 16.3 8.6 15.4Q9.5 10.4 13.2 10.8Q14.9 6.3 18.4 8Q20.9 4.2 24 7Q27.1 4.2 29.6 8Q33.1 6.3 34.8 10.8Q38.5 10.4 39.4 15.4Q43.1 16.3 43 21.4Q46.4 23.5 45.4 28.4Z";
const SHELL_RIBS =
  "M24 36L3.6 24.8M24 36L6.7 18.2M24 36L10.8 12.9M24 36L15.7 9.2M24 36L21.2 7.2M24 36L26.8 7.2M24 36L32.3 9.2M24 36L37.2 12.9M24 36L41.3 18.2M24 36L44.4 24.8";

function ShellArt({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#f7e6b0" />
          <stop offset="0.45" stopColor="#d9b25e" />
          <stop offset="0.8" stopColor="#b78a3a" />
          <stop offset="1" stopColor="#8f6b2e" />
        </linearGradient>
      </defs>
      <path d="M14 41 17.5 33h13l3.5 8Z" fill={`url(#${id})`} />
      <path d={SHELL_FAN} fill={`url(#${id})`} />
      <path
        d={SHELL_RIBS}
        fill="none"
        stroke="#7a5a24"
        strokeOpacity=".5"
        strokeWidth=".9"
        strokeLinecap="round"
      />
      <path
        d={SHELL_RIBS}
        fill="none"
        stroke="#fff6d8"
        strokeOpacity=".55"
        strokeWidth=".5"
        strokeLinecap="round"
        transform="translate(.7 .2)"
      />
    </>
  );
}

/** A small gold scallop shell between two hairlines that draw outward. */
export function ShellDivider({ className = "" }: { className?: string }) {
  return (
    <span className={`gold-divider ${className}`} aria-hidden="true">
      <span className="gold-line gold-line-l" />
      <svg className="gold-shell" viewBox="0 0 48 42" aria-hidden="true">
        <ShellArt id="gd-shell" />
      </svg>
      <span className="gold-line gold-line-r" />
      <span className="gold-shine" />
    </span>
  );
}

/** A gold scallop shell on its own, for crowns and corners. */
export function ShellMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 42"
      aria-hidden="true"
      focusable="false"
    >
      <ShellArt id="gd-mark" />
    </svg>
  );
}

/** Two interlocked gold hearts over a flowing gold line: a closing flourish. */
export function HeartsFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 60"
      aria-hidden="true"
      focusable="false"
    >
      <GoldDefs id="gd-flourish" />
      <g
        fill="none"
        stroke="url(#gd-flourish)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 44C50 34 96 36 128 42M294 44C250 34 204 36 172 42" />
        <path d="M150 50 133 33C127 26 132 14 142 14c4 0 7 3 8 6 1-3 4-6 8-6 10 0 15 12 9 19L150 50Z" />
        <path d="M158 46 141 29C135 22 140 10 150 10c4 0 7 3 8 6 1-3 4-6 8-6 10 0 15 12 9 19L158 46Z" />
      </g>
    </svg>
  );
}

/** One small gold heart between two hairlines: the shared heading's closing divider. */
export function HeartDivider({ className = "" }: { className?: string }) {
  return (
    <span className={`gold-divider ${className}`} aria-hidden="true">
      <span className="gold-line gold-line-l" />
      <svg className="gold-heart" viewBox="0 0 24 22" aria-hidden="true">
        <GoldDefs id="gd-heart" />
        <path
          d="M12 20.5 3 11.2C-0.5 7.4 1.8 2 6.6 2c2.4 0 4 1.3 5.4 3.2C13.4 3.3 15 2 17.4 2 22.2 2 24.5 7.4 21 11.2L12 20.5Z"
          fill="none"
          stroke="url(#gd-heart)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
      <span className="gold-line gold-line-r" />
      <span className="gold-shine" />
    </span>
  );
}

/** Two interlocked gold hearts between two hairlines. */
export function HeartsDivider({ className = "" }: { className?: string }) {
  return (
    <span className={`gold-divider ${className}`} aria-hidden="true">
      <span className="gold-line gold-line-l" />
      <svg className="gold-shell" viewBox="0 0 44 32" aria-hidden="true">
        <GoldDefs id="gd-hearts" />
        <g
          fill="none"
          stroke="url(#gd-hearts)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        >
          <path d="M15 29 4 17C0 12 3 5 9 5c3 0 5 2 6 4 1-2 3-4 6-4 6 0 9 7 5 12L15 29Z" />
          <path d="M29 29 18 17c-4-5-1-12 5-12 3 0 5 2 6 4 1-2 3-4 6-4 6 0 9 7 5 12L29 29Z" />
        </g>
      </svg>
      <span className="gold-line gold-line-r" />
      <span className="gold-shine" />
    </span>
  );
}

/** A gold "&" between two hairlines, for between the couple's names. */
export function GoldAmpersand() {
  return (
    <span className="gold-amp" aria-hidden="true">
      <span className="gold-line gold-line-l" />
      <span className="gold-amp-mark">&amp;</span>
      <span className="gold-line gold-line-r" />
    </span>
  );
}
