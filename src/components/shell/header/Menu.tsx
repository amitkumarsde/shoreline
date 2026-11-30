"use client";

import { X } from "lucide-react";
import { useEffect } from "react";
import { MenuLink } from "./MenuLink";

export type ChapterItem = {
  id: string;
  label: string;
};

type MenuProps = {
  open: boolean;
  chapters: readonly ChapterItem[];
  activeId: string;
  closeLabel: string;
  onClose: () => void;
};

/** Frosted-glass chapter index drawer inside the invitation frame. */
export function Menu({
  open,
  chapters,
  activeId,
  closeLabel,
  onClose,
}: MenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: a tap outside closes it; Escape is handled for the whole window above
    <div
      id="chapters-drawer"
      className="hd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Invitation chapters"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <nav className="hd-drawer">
        <div className="hd-drawer-head">
          <span className="hd-drawer-eyebrow">Chapters</span>
          <button
            type="button"
            className="hd-close"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <X size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
        <ol className="hd-list">
          {chapters.map((ch, i) => (
            <MenuLink
              key={ch.id}
              id={ch.id}
              index={i}
              label={ch.label}
              active={activeId === ch.id}
              onSelect={onClose}
            />
          ))}
        </ol>
      </nav>
    </div>
  );
}
