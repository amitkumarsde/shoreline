import { artUrl } from "@/lib/art-url";

// Still paper grain + warm light wash inside the phone.
export function Paper() {
  return (
    <div aria-hidden="true" className="paper">
      <div className="paper-light" />
      <div
        className="paper-grain"
        style={{ backgroundImage: artUrl("grain") }}
      />
    </div>
  );
}
