// Romantic light leaks and a warm colour grade over the whole invitation. Pure CSS, no images.
export function LightLeaks() {
  return (
    <div className="fx-leaks" aria-hidden="true">
      <span className="fx-leak fx-leak-a" />
      <span className="fx-leak fx-leak-b" />
      <span className="fx-leak fx-leak-c" />
      <span className="fx-grade" />
    </div>
  );
}
