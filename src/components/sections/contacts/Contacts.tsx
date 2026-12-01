import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import Image from "next/image";
import cornerLeft from "@/assets/corner_flowers_left.webp";
import roses from "@/assets/families_roses_left.webp";
import { ShellMark } from "@/components/ui/Ornament";
import { SeaBackdrop } from "@/components/ui/SeaBackdrop";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ContactCard } from "./ContactCard";

// Section 10: who to call or message, on the shared ornate card over the shared sea and marble floor.
// Tap a name to copy the number, or use the call and WhatsApp buttons.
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
      <SeaBackdrop />
      <Image
        src={roses}
        alt=""
        className="fx-corner fx-corner-l"
        sizes="46vw"
      />
      <Image
        src={cornerLeft}
        alt=""
        className="fx-corner fx-corner-r is-mirror"
        sizes="46vw"
      />
      <SectionTitle id="contacts-title" eyebrow={t.eyebrow} title={t.title} />
      <div className="ct-card" data-reveal>
        <span className="ornate-shape" aria-hidden="true">
          <span className="ornate-card" />
          <span className="ornate-bump" />
        </span>
        <ShellMark className="ornate-crest" />
        <ul className="ct-list">
          {people.map((c) => (
            <ContactCard key={c.phone} c={c} t={t} />
          ))}
        </ul>
        <ShellMark className="ornate-seal" />
      </div>
    </section>
  );
}
