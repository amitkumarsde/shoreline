// A small glass bottle lying on its side, corked, with the rolled reply tied in gold inside.
export function BottleSvg() {
  return (
    <svg viewBox="0 0 170 70" className="r-bottle-svg" aria-hidden="true">
      <defs>
        <linearGradient id="btl-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d7ecf3" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#9cc4d6" stopOpacity="0.45" />
          <stop offset="1" stopColor="#5f8fa8" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="btl-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#dcc7a0" />
        </linearGradient>
        <linearGradient id="btl-cork" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9a172" />
          <stop offset="1" stopColor="#8a6542" />
        </linearGradient>
      </defs>
      <ellipse cx="72" cy="64" rx="58" ry="4" fill="#17364f" opacity="0.15" />
      <rect
        x="26"
        y="24"
        width="78"
        height="20"
        rx="10"
        fill="url(#btl-paper)"
      />
      <rect x="62" y="23" width="5" height="22" fill="#b8924a" />
      <path
        d="M8 34c0-16 8-24 24-24h70c10 0 16 8 24 12h22v24h-22c-8 4-14 12-24 12H32C16 58 8 50 8 34z"
        fill="url(#btl-glass)"
        stroke="#6f9ab2"
        strokeWidth="1.6"
      />
      <rect
        x="148"
        y="24"
        width="16"
        height="20"
        rx="3"
        fill="url(#btl-cork)"
      />
      <path
        d="M22 18c18-4 50-4 76-2"
        stroke="#fff"
        strokeOpacity="0.75"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
