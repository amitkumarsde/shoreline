import { HeartDivider, ShellDivider } from "@/components/ui/Ornament";

// The shared section heading: a shell divider, small gold capitals, a script title and a heart divider.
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
      <ShellDivider />
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 id={id} className="section-script">
        {title}
      </h2>
      <HeartDivider />
    </header>
  );
}
