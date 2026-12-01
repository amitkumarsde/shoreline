import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import Image from "next/image";
import cornerLeft from "@/assets/flowers_1.webp";
import shellFlowers from "@/assets/flowers_3.webp";
import { SeaBackdrop } from "@/components/ui/SeaBackdrop";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { WishPearls } from "./WishPearls";

// Section 7: every wish is a pearl on a string; swipe along it to read them on the shared ornate card. A feather icon
// leaves a wish of your own. Sea behind, marble floor, shell flowers on the left and blossoms on the right.
export function Wishes({ guestName }: { guestName: string }) {
  const t = templateData.labels.wishes;
  const { wishes } = userData;
  return (
    <section id="wishes" className="wishes" aria-labelledby="wishes-title">
      <SeaBackdrop />
      <Image
        src={shellFlowers}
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
      <SectionTitle id="wishes-title" eyebrow={t.eyebrow} title={t.title} />
      <div className="wi-wrap" data-reveal>
        <WishPearls wishes={wishes} t={t} guestName={guestName} />
      </div>
    </section>
  );
}
