"use client";

import { Check, Copy, Navigation } from "lucide-react";
import { useState } from "react";
import { mapsUrl } from "@/lib/links";
import { playSound } from "@/lib/sound";

// Directions (opens maps) and Copy address (with a short "copied" note).
export function VenueActions({
  address,
  mapsQuery,
  t,
}: {
  address: string;
  mapsQuery: string;
  t: { directions: string; copyAddress: string; copied: string };
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    playSound("tap");
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="v-actions">
      <button type="button" className="e-btn" onClick={copy}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        {copied ? t.copied : t.copyAddress}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? t.copied : ""}
      </span>
    </div>
  );
}
