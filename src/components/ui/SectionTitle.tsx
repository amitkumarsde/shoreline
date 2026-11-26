import { PearlDivider } from "@/components/ui/Ornament";

// The shared section heading: small gold capitals, a script title and a pearl divider.
export function SectionTitle({
  id,
  eyebrow,
  title,
  light,
}: {
  id: string;
  eyebrow: string;
  title: string;
  light?: boolean;
}) {
  return (
    <header className={`section-title${light ? " is-light" : ""}`} data-reveal>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 id={id} className="section-script">
        {title}
      </h2>
      <PearlDivider />
    </header>
  );
}
