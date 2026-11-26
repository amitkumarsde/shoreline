import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import Image from "next/image";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { IMAGES } from "@/lib/images";

// Section 11: the floral border returns (border) on a deep sea-blue night (background); simple words.
export function Closing({ guestName }: { guestName: string }) {
  const t = templateData.labels.closing;
  const { bride, groom } = userData;
  const img = {
    // src: IMAGES["border-left"],  (fresh start: that image was removed from the project)
    alt: "",
    fill: true,
    sizes: "(min-width: 600px) 240px, 60vw",
  };
  return (
    <section id="closing" className="closing" aria-labelledby="closing-title">

      <div className="cl-inner">
        <SectionTitle
          id="closing-title"
          eyebrow={t.eyebrow}
          title={t.title}
          light
        />
        <p className="cl-signoff" data-reveal>
          {t.signoff}
        </p>
        <p className="cl-names" data-reveal>
          {bride.firstName} &amp; {groom.firstName}
        </p>
        <div className="cl-for" data-reveal>
          <span className="cl-rule" aria-hidden="true" />
          <p className="cl-for-label">{t.specialFor}</p>
          <p className="cl-guest">{guestName}</p>
        </div>
        <p className="cl-credit">{templateData.credit}</p>
      </div>
    </section>
  );
}
