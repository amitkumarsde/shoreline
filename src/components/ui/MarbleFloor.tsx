// The white marble floor along the bottom of a section, like the one in Welcome: soft grey veins and a glossy sheen
// that reflects the sky. Pure CSS; the height is set with --floor-h.
export function MarbleFloor({ className = "" }: { className?: string }) {
  return <div className={`fx-floor ${className}`} aria-hidden="true" />;
}
