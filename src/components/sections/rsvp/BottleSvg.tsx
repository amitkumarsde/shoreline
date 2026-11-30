// A crystal-clear glass bottle standing upright, corked, with the rolled reply tied with a gold ribbon inside.
export function BottleSvg() {
  return (
    <svg viewBox="0 0 70 140" className="r-bottle-svg" aria-hidden="true">
      <defs>
        <linearGradient id="btl-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#cfe6f1" stopOpacity="0.8" />
          <stop offset="0.3" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="0.7" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#b7d5e4" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="btl-paper" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e8d6b2" />
          <stop offset="0.45" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#dcc7a0" />
        </linearGradient>
        <linearGradient id="btl-cork" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b88c5d" />
          <stop offset="0.5" stopColor="#d9b88a" />
          <stop offset="1" stopColor="#8a6542" />
        </linearGradient>
      </defs>
      {/* the rolled reply, tied in gold */}
      <rect
        x="22"
        y="70"
        width="26"
        height="50"
        rx="13"
        fill="url(#btl-paper)"
      />
      <rect x="22" y="88" width="26" height="4" fill="#b8924a" />
      <path
        d="M35 90c-6 6-10 4-12 0M35 90c6 6 10 4 12 0"
        stroke="#b8924a"
        strokeWidth="1.4"
        fill="none"
      />
      {/* the glass */}
      <path
        d="M26 22V44C26 54 8 58 8 82V122C8 132 14 136 24 136H46C56 136 62 132 62 122V82C62 58 44 54 44 44V22Z"
        fill="url(#btl-glass)"
        stroke="#8fb5c9"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16 84C16 70 24 62 31 58"
        stroke="#fff"
        strokeOpacity="0.9"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M55 90V118"
        stroke="#fff"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="35" cy="132" rx="16" ry="2.4" fill="#fff" opacity="0.5" />
      {/* the neck ring and the cork */}
      <rect
        x="24"
        y="18"
        width="22"
        height="5"
        rx="2"
        fill="#dbe9f1"
        stroke="#8fb5c9"
        strokeWidth="1"
      />
      <rect x="27" y="4" width="16" height="16" rx="3" fill="url(#btl-cork)" />
    </svg>
  );
}
