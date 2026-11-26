// A lifebuoy ring in code: white and sea-blue bands, a twisted rope round the rim, hanging from a cord.
const R = 69;
const C = 2 * Math.PI * R;
const SEG = (C / 8).toFixed(2);
const TIES = [0, 90, 180, 270];

export function Lifebuoy() {
  return (
    <svg viewBox="0 0 200 236" className="ct-buoy" aria-hidden="true">
      <defs>
        <radialGradient id="buoy-shade" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.8" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#0f2232" stopOpacity="0.35" />
        </radialGradient>
      </defs>
      {/* the cord it hangs from */}
      <path
        d="M100 0v40"
        stroke="#b8924a"
        strokeWidth="3"
        strokeDasharray="5 2"
      />
      <g transform="translate(0 36)">
        <ellipse
          cx="104"
          cy="196"
          rx="70"
          ry="5"
          fill="#17364f"
          opacity="0.1"
        />
        <circle
          cx="100"
          cy="100"
          r={R}
          fill="none"
          stroke="#fbf8f2"
          strokeWidth="42"
        />
        <circle
          cx="100"
          cy="100"
          r={R}
          fill="none"
          stroke="#1d4566"
          strokeWidth="42"
          strokeDasharray={`${SEG} ${SEG}`}
          strokeDashoffset={(C / 16).toFixed(2)}
        />
        <circle
          cx="100"
          cy="100"
          r={R}
          fill="none"
          stroke="url(#buoy-shade)"
          strokeWidth="42"
        />
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke="#17364f"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <circle
          cx="100"
          cy="100"
          r="48"
          fill="none"
          stroke="#17364f"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        {/* rope round the rim, bound across the ring at four points */}
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="#c9a46a"
          strokeWidth="3.2"
          strokeDasharray="4 2.4"
        />
        {TIES.map((a) => (
          <g key={a} transform={`rotate(${a + 45} 100 100)`}>
            <path
              d="M100 6v40"
              stroke="#c9a46a"
              strokeWidth="3.2"
              strokeDasharray="4 2.4"
            />
          </g>
        ))}
        <path
          d="M52 62a62 62 0 0 1 40-28"
          stroke="#fff"
          strokeOpacity="0.8"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}
