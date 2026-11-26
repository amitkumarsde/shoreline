"use client";

import { Feather } from "lucide-react";
import { useState } from "react";
import { whatsappUrl } from "@/lib/links";
import { playSound } from "@/lib/sound";

type Labels = { messagePlaceholder: string; send: string; success: string };

// Leave a wish, signed with the invitee's name: it joins the jar here and reaches the couple on WhatsApp.
export function WishForm(p: {
  t: Labels;
  guestName: string;
  phone: string;
  couple: string;
  onSent: (message: string) => void;
}) {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = String(
      new FormData(e.currentTarget).get("message") ?? "",
    ).trim();
    if (!message) return;
    playSound("whoosh");
    window.open(
      whatsappUrl(
        p.phone,
        `A wish for ${p.couple}\n\n“${message}”\n— ${p.guestName}`,
      ),
      "_blank",
      "noopener",
    );
    p.onSent(message);
    setSent(true);
  };

  if (sent) return <p className="wi-sent">{p.t.success}</p>;

  return (
    <form className="wi-form" onSubmit={submit}>
      <label className="field">
        <span className="sr-only">{p.t.messagePlaceholder}</span>
        <textarea
          name="message"
          placeholder={p.t.messagePlaceholder}
          required
          maxLength={240}
          rows={2}
        />
      </label>
      <button type="submit" className="e-btn wi-send">
        <Feather aria-hidden="true" />
        {p.t.send}
      </button>
    </form>
  );
}
