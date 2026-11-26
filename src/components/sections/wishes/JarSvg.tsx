// The glass jar in code: open neck tied with twine, clear glass, a little sand and rolled notes inside.
const NOTES = [
  { x: 52, y: 206, r: -14 },
  { x: 98, y: 212, r: 8 },
  { x: 74, y: 190, r: 22 },
  { x: 118, y: 192, r: -26 },
  { x: 60, y: 168, r: -4 },
  { x: 104, y: 170, r: 14 },
  { x: 82, y: 148, r: -18 },
];

export function JarSvg() {
  return (
    <svg viewBox="0 0 200 250" className="wi-jar-svg" aria-hidden="true">
      <defs>
        <linearGradient id="jar-glass" x1="0" x2="1">
          <stop offset="0" stopColor="#cfe4ee" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#a9c9da" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="jar-note" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.55" stopColor="#f1e4c9" />
          <stop offset="1" stopColor="#d8c39d" />
        </linearGradient>
        <linearGradient id="jar-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ecd9b6" />
          <stop offset="1" stopColor="#d6bc8e" />
        </linearGradient>
        <clipPath id="jar-inside">
          <path d="M72 56c0 14-40 18-40 54v104c0 20 20 28 68 28s68-8 68-28V110c0-36-40-40-40-54z" />
        </clipPath>
      </defs>

      {/* shadow on the sand-coloured floor */}
      <ellipse cx="100" cy="244" rx="70" ry="5" fill="#17364f" opacity="0.12" />

      <g clipPath="url(#jar-inside)">
        <path
          d="M20 226c30-8 60 4 90-2s50-6 70 0v30H20z"
          fill="url(#jar-sand)"
        />
        {NOTES.map((n) => (
          <g
            key={`${n.x}-${n.y}`}
            transform={`translate(${n.x} ${n.y}) rotate(${n.r})`}
          >
            <rect
              x="-22"
              y="-7"
              width="44"
              height="14"
              rx="7"
              fill="url(#jar-note)"
            />
            <ellipse cx="22" cy="0" rx="2.4" ry="6.4" fill="#cdb68c" />
            <rect
              x="-2"
              y="-7.4"
              width="4"
              height="14.8"
              fill="#b8924a"
              opacity="0.85"
            />
          </g>
        ))}
      </g>

      {/* glass body and neck */}
      <path
        d="M70 30h60v26c0 14 40 18 40 54v104c0 22-22 30-70 30s-70-8-70-30V110c0-36 40-40 40-54z"
        fill="url(#jar-glass)"
        stroke="#7fa6bd"
        strokeOpacity="0.7"
        strokeWidth="2"
      />
      <ellipse
        cx="100"
        cy="30"
        rx="30"
        ry="5"
        fill="#eaf4f8"
        stroke="#7fa6bd"
        strokeOpacity="0.7"
        strokeWidth="2"
      />
      {/* twine around the neck */}
      <path
        d="M69 44c20 6 42 6 62 0M69 49c20 6 42 6 62 0"
        stroke="#b8924a"
        strokeWidth="2.4"
        fill="none"
      />
      <path
        d="M128 48c6 8 4 18-2 24M131 47c8 6 10 14 8 22"
        stroke="#b8924a"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      {/* light on the glass */}
      <path
        d="M44 116c-2 30-2 66 0 96"
        stroke="#fff"
        strokeOpacity="0.7"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M156 128c1 16 1 32 0 46"
        stroke="#fff"
        strokeOpacity="0.45"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M78 36v14"
        stroke="#fff"
        strokeOpacity="0.6"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
