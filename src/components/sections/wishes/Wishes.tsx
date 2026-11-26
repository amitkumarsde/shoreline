import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { WishJar } from "./WishJar";

// Section 7: a glass jar of rolled wishes over misty blue; notes rise and unroll one by one.
export function Wishes({ guestName }: { guestName: string }) {
  const t = templateData.labels.wishes;
  const { bride, groom, wishes, wedding } = userData;
  return (
    <section id="wishes" className="wishes" aria-labelledby="wishes-title">
      <SectionTitle id="wishes-title" eyebrow={t.eyebrow} title={t.title} />
      <div className="wi-wrap" data-reveal>
        <WishJar
          wishes={wishes}
          t={t}
          guestName={guestName}
          phone={wedding.supportContact.whatsapp}
          couple={`${bride.firstName} & ${groom.firstName}`}
        />
      </div>
    </section>
  );
}
