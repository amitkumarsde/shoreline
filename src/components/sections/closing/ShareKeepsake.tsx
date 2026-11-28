"use client";

import { Check, Share2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { playSound } from "@/lib/sound";

/** Native share sheet with clipboard link-copy fallback. */
export function ShareKeepsake({ couple }: { couple: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const share = async () => {
    playSound("tap");
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${couple} · Wedding Invitation`, url });
        return;
      } catch {
        // User cancelled or share failed; fall back to copy.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Ignore clipboard restriction.
    }
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" className="cl-share" onClick={share}>
      {copied ? (
        <>
          <Check size={14} strokeWidth={1.8} aria-hidden="true" />
          Link copied
        </>
      ) : (
        <>
          <Share2 size={14} strokeWidth={1.6} aria-hidden="true" />
          Share invitation
        </>
      )}
    </button>
  );
}
