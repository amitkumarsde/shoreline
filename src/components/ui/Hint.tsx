import { ChevronsRight, RotateCw } from "lucide-react";

// A small, clear helper that tells the guest what to do on a screen: swipe, or tap to turn. It fades away once they do it.
export function Hint({
  text,
  kind,
  className = "",
}: {
  text: string;
  kind: "swipe" | "turn";
  className?: string;
}) {
  const Icon = kind === "swipe" ? ChevronsRight : RotateCw;
  return (
    <p className={`hint-chip hint-${kind} ${className}`} aria-hidden="true">
      <Icon className="hint-icon" />
      <span>{text}</span>
    </p>
  );
}
