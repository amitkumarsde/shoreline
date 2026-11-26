import { artUrl } from "@/lib/art-url";

// The still background inside the phone: soft light over sand with a fine grain.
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
