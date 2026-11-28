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

/** A small gold scallop shell between two hairlines that draw outward. */
export function ShellDivider({ className = "" }: { className?: string }) {
  return (
    <span className={`gold-divider ${className}`} aria-hidden="true">
      <span className="gold-line gold-line-l" />
      <svg className="gold-shell" viewBox="0 0 40 32" aria-hidden="true">
        <GoldDefs id="gd-shell" />
        <path
          d="M20 30 4 14C2 9 6 3 12 3c3 0 5 1 8 3 3-2 5-3 8-3 6 0 10 6 8 11L20 30Z"
          fill="url(#gd-shell)"
        />
        <g stroke="#7a5a24" strokeOpacity=".45" strokeWidth=".7" fill="none">
          <path d="M20 29 9 6M20 29 15 4M20 29V5M20 29 25 4M20 29 31 6M20 29 5 12M20 29 35 12" />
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

/** Two gold hairlines around one small pearl: the quiet divider for inner sections. */
export function PearlDivider({ className = "" }: { className?: string }) {
  return (
    <span className={`gold-divider ${className}`} aria-hidden="true">
      <span className="gold-line gold-line-l" />
      <span className="gold-pearl" data-pearl />
      <span className="gold-line gold-line-r" />
    </span>
  );
}
