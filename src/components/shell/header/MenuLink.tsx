"use client";

import { playSound } from "@/lib/sound";

type MenuLinkProps = {
  id: string;
  index: number;
  label: string;
  active: boolean;
  onSelect: () => void;
};

/** Single chapter row inside the floating navigation drawer. */
export function MenuLink({
  id,
  index,
  label,
  active,
  onSelect,
}: MenuLinkProps) {
  const num = String(index + 1).padStart(2, "0");

  const handleClick = () => {
    playSound("tap");
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    onSelect();
  };

  return (
    <li>
      <button
        type="button"
        className={`hd-link${active ? " is-active" : ""}`}
        onClick={handleClick}
        aria-current={active ? "location" : undefined}
      >
        <span className="hd-num" aria-hidden="true">
          {num}
        </span>
        <span className="hd-label">{label}</span>
        <span className="hd-dot" aria-hidden="true" />
      </button>
    </li>
  );
}
