import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import Image from "next/image";
import closingLeftDecor from "@/assets/closing_left_decor.webp";
import { SeaBackdrop } from "@/components/ui/SeaBackdrop";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { MomentsGrid } from "./MomentsGrid";

// Section 9: four prints on the shared sea backdrop; diagonal pairs turn over to new photos in turn. A small button
// on the marble floor opens every photo full screen.
export function Moments() {
  const t = templateData.labels.moments;
  const { gallery } = userData;
  return (
    <section id="moments" className="moments" aria-labelledby="moments-title">
      <SeaBackdrop />
      <Image
        src={closingLeftDecor}
        alt=""
        className="fx-corner fx-corner-l"
        sizes="54vw"
      />
      <Image
        src={closingLeftDecor}
        alt=""
        className="fx-corner fx-corner-r is-mirror"
        sizes="54vw"
      />
      <SectionTitle id="moments-title" eyebrow={t.eyebrow} title={t.title} />
      {gallery.length ? (
        <MomentsGrid moments={gallery} t={t} />
      ) : (
        <p className="wi-empty mo-empty">{t.empty}</p>
      )}
    </section>
  );
}
