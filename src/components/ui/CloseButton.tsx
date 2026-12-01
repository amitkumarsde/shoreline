"use client";

import { X } from "lucide-react";
import type { Ref } from "react";

/** Shared round close button for full-screen overlays, aligned to the top-right nav position. */
export function CloseButton({
  onClick,
  label = "Close",
  className = "",
  buttonRef,
}: {
  onClick: () => void;
  label?: string;
  className?: string;
  buttonRef?: Ref<HTMLButtonElement>;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className={
        className ? `fx-circle fx-close ${className}` : "fx-circle fx-close"
      }
      aria-label={label}
      onClick={onClick}
    >
      <X aria-hidden="true" />
    </button>
  );
}
