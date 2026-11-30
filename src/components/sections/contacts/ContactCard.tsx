"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { telUrl, whatsappUrl } from "@/lib/links";
import { playSound } from "@/lib/sound";

type Contact = {
  name: string;
  relation: string;
  phone: string;
  whatsapp: string;
};

// One person to reach: tap name to copy number, or use Call / WhatsApp.
export function ContactCard({
  c,
  t,
}: {
  c: Contact;
  t: { call: string; whatsapp: string };
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copyPhone = async () => {
    playSound("tap");
    try {
      await navigator.clipboard.writeText(c.phone);
    } catch {
      // Clipboard may be blocked in insecure contexts; still show feedback.
    }
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <li className="ct-person">
      <button
        type="button"
        className="ct-who"
        onClick={copyPhone}
        aria-label={`Copy phone number for ${c.name}`}
      >
        <span className="ct-name">{c.name}</span>
        <span className="ct-role" aria-live="polite">
          {copied ? "Number copied" : c.relation}
        </span>
      </button>
      <a
        className="ct-icon"
        href={telUrl(c.phone)}
        aria-label={`${t.call} ${c.name}`}
        onClick={() => playSound("tap")}
      >
        <Phone aria-hidden="true" />
      </a>
      <a
        className="ct-icon"
        href={whatsappUrl(c.whatsapp)}
        target="_blank"
        rel="noreferrer"
        aria-label={`${t.whatsapp} ${c.name}`}
        onClick={() => playSound("tap")}
      >
        <MessageCircle aria-hidden="true" />
      </a>
    </li>
  );
}
