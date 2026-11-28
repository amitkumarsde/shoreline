import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ShoreBorder } from "@/components/ui/ShoreBorder";
import { ContactCard } from "./ContactCard";
import { Lifebuoy } from "./Lifebuoy";

// Section 10: a lifebuoy ring swaying on its cord, then who to call or message, on pale sand.
export function Contacts() {
  const t = templateData.labels.contacts;
  const { bride, groom, wedding } = userData;
  const people = [groom.contact, bride.contact, wedding.supportContact];
  return (
    <section
      id="contacts"
      className="contacts"
      aria-labelledby="contacts-title"
    >
      <ShoreBorder fromColor="var(--bg-moments)" />
      <div className="ct-hang" data-reveal>
        <Lifebuoy />
      </div>
      <SectionTitle id="contacts-title" eyebrow={t.eyebrow} title={t.title} />
      <ul className="ct-list" data-reveal>
        {people.map((c) => (
          <ContactCard key={c.phone} c={c} t={t} />
        ))}
      </ul>
    </section>
  );
}
