import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import Image from "next/image";
import decor from "@/assets/celebrations_left_decor.webp";
import lanterns from "@/assets/lanterns.webp";
import { SeaBackdrop } from "@/components/ui/SeaBackdrop";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { EventsCarousel } from "./EventsCarousel";

// Section 5: the celebrations, one at a time, swiped sideways; a pearl slides along a straight line at the bottom as they go by.
// A guest's personal link shows only the events they are invited to.
export function Celebrations({ allowed }: { allowed?: string[] }) {
  const t = templateData.labels.celebrations;
  const { bride, groom, wedding } = userData;
  const events = userData.events.filter(
    (e) => !allowed || allowed.includes(e.id),
  );
  if (!events.length) return null;
  return (
    <section
      id="celebrations"
      className="celebrations"
      aria-labelledby="celebrations-title"
    >
      <div className="e-scroll" style={{ ["--n" as string]: events.length }}>
        <div className="e-panel">
          <SeaBackdrop />
          <SectionTitle
            id="celebrations-title"
            eyebrow={t.eyebrow}
            title={t.title}
          />
          <EventsCarousel
            events={events}
            t={t}
            timeZone={wedding.timeZone}
            couple={`${bride.firstName} & ${groom.firstName}`}
          />
          <Image src={decor} alt="" className="e-decor" sizes="42vw" />
          <Image src={lanterns} alt="" className="e-lanterns" sizes="24vw" />
        </div>
      </div>
    </section>
  );
}
