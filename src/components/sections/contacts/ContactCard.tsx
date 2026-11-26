import { MessageCircle, Phone } from "lucide-react";
import { telUrl, whatsappUrl } from "@/lib/links";

type Contact = {
  name: string;
  relation: string;
  phone: string;
  whatsapp: string;
};

// One person to reach: name and role on the left, call and WhatsApp as small round links on the right.
export function ContactCard({
  c,
  t,
}: {
  c: Contact;
  t: { call: string; whatsapp: string };
}) {
  return (
    <li className="ct-person">
      <span className="ct-who">
        <span className="ct-name">{c.name}</span>
        <span className="ct-role">{c.relation}</span>
      </span>
      <a
        className="ct-icon"
        href={telUrl(c.phone)}
        aria-label={`${t.call} ${c.name}`}
      >
        <Phone aria-hidden="true" />
      </a>
      <a
        className="ct-icon"
        href={whatsappUrl(c.whatsapp)}
        target="_blank"
        rel="noreferrer"
        aria-label={`${t.whatsapp} ${c.name}`}
      >
        <MessageCircle aria-hidden="true" />
      </a>
    </li>
  );
}
