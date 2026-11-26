// One rolling number (like a fine watch) with its label. Each digit is a strip of 0-9 moved by transform.
function Digit({ value }: { value: number }) {
  return (
    <span className="c-digit">
      <span
        className="c-strip"
        style={{ transform: `translate3d(0, ${-value * 10}%, 0)` }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
    </span>
  );
}

export function CountdownUnit({
  value,
  label,
  digits = 2,
}: {
  value: number;
  label: string;
  digits?: number;
}) {
  const text = String(value).padStart(digits, "0");
  return (
    <div className="c-unit">
      <span className="c-number" aria-hidden="true">
        {[...text].map((d, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: digit positions are fixed
          <Digit key={i} value={Number(d)} />
        ))}
      </span>
      <span className="c-label">{label}</span>
    </div>
  );
}
