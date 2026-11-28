"use client";

import { Check, Copy, Navigation } from "lucide-react";
import { useState } from "react";
import { mapsUrl } from "@/lib/links";
import { playSound } from "@/lib/sound";

// Two plain icons: copy the address, and open the directions in the maps app.
export function VenueActions({
  address,
  mapsQuery,
  t,
  className = "e-icons v-actions",
}: {
  address: string;
  mapsQuery: string;
  t: { directions: string; copyAddress: string; copied: string };
  className?: string;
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
    <div className={className}>
      <button
        type="button"
        className="v-map-icon"
        onClick={copy}
        aria-label={copied ? t.copied : t.copyAddress}
        title={copied ? t.copied : t.copyAddress}
      >
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </button>
      <a
        className="v-map-icon"
        href={mapsUrl(mapsQuery)}
        target="_blank"
        rel="noreferrer"
        onClick={() => playSound("tap")}
        aria-label={t.directions}
        title={t.directions}
      >
        <Navigation aria-hidden="true" />
      </a>
      <span className="sr-only" aria-live="polite">
        {copied ? t.copied : ""}
      </span>
    </div>
  );
}
