import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import Image from "next/image";
import cornerLeft from "@/assets/corner_flowers_left.webp";
import roses from "@/assets/families_roses_left.webp";
import { FitName } from "@/components/ui/FitName";
import { SeaBackdrop } from "@/components/ui/SeaBackdrop";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { VenueMap } from "./VenueMap";
import { VenueTravel } from "./VenueTravel";

// Section 6: the venue rendered directly over the shared sea backdrop and marble floor: the map, name, address,
// and connectivity routes.
export function Venue() {
  const t = templateData.labels.venue;
  const { events, travel, wedding } = userData;
  const main =
    events.find((e) => e.start.startsWith(wedding.date)) ?? events[0];
  const v = main.venue;
  return (
    <section id="venue" className="venue" aria-labelledby="venue-title">
      <SeaBackdrop />
      <Image
        src={cornerLeft}
        alt=""
        className="fx-corner fx-corner-l"
        sizes="46vw"
      />
      <Image
        src={roses}
        alt=""
        className="fx-corner fx-corner-r is-mirror"
        sizes="46vw"
      />
      <SectionTitle id="venue-title" eyebrow={t.eyebrow} title={t.title} />
      <div className="v-card" data-reveal>
        <div className="v-frame">
          <VenueMap />
        </div>
        <FitName as="p" className="v-name" text={v.name} />
        <span className="e-rule" aria-hidden="true">
          <i />
        </span>
        <VenueTravel routes={travel} title={t.getThere} />
      </div>
    </section>
  );
}
