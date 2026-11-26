// Outbound links: maps, calls and WhatsApp. RSVP and wishes are sent by WhatsApp, so no backend is needed.

const digits = (phone: string) => phone.replace(/[^\d]/g, "");

/** Opens the place in the guest's maps app (Google Maps works on every phone). */
export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Starts a phone call. */
export function telUrl(phone: string) {
  return `tel:+${digits(phone)}`;
}

/** Opens a WhatsApp chat, optionally with a ready-written message. */
export function whatsappUrl(phone: string, text?: string) {
  return `https://wa.me/${digits(phone)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
