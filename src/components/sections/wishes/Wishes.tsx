import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { Petals } from "@/components/shell/effects/Petals";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ShoreBorder } from "@/components/ui/ShoreBorder";
import { WishPearls } from "./WishPearls";

// Section 7: every wish is a pearl on a string; swipe along it to read them. A feather icon leaves a wish of your own.
// Blush pearl white, with a few petals drifting slowly.
export function Wishes({ guestName }: { guestName: string }) {
  const t = templateData.labels.wishes;
  const { bride, groom, wishes, wedding } = userData;
  return (
    <section id="wishes" className="wishes" aria-labelledby="wishes-title">
      <ShoreBorder fromColor="var(--bg-venue)" flip />
      <Petals />
      <SectionTitle id="wishes-title" eyebrow={t.eyebrow} title={t.title} />
      <div className="wi-wrap" data-reveal>
        <WishPearls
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
