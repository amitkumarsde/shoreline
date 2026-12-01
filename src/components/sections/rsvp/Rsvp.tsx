import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import Image from "next/image";
import roses from "@/assets/flowers_2.webp";
import shellFlowers from "@/assets/flowers_3.webp";
import type { Guest } from "@/components/Invitation";
import { SeaBackdrop } from "@/components/ui/SeaBackdrop";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { formatLongDate } from "@/lib/dates";
import { RsvpGate } from "./RsvpGate";
import { RsvpScroll } from "./RsvpScroll";

// Section 8: a letter to the invitee on the shared ornate card. Their answer rolls into a bottle and sails away.
// Sea behind, marble floor, shell flowers on the left and Family's roses on the right.
export function Rsvp({ guest }: { guest: Guest }) {
  const t = templateData.labels.rsvp;
  const { bride, groom, wedding } = userData;
  const closesAt = Date.parse(`${wedding.rsvpDeadline}T23:59:59+05:30`);
  return (
    <section id="rsvp" className="rsvp" aria-labelledby="rsvp-title">
      <SeaBackdrop />
      <Image
        src={shellFlowers}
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
      <SectionTitle id="rsvp-title" eyebrow={t.eyebrow} title={t.title} />
      <div className="r-wrap" data-reveal>
        <RsvpGate
          closesAt={closesAt}
          closedAtBuild={Date.now() > closesAt}
          closed={
            <div className="r-scroll">
              <p className="r-closed">{t.closed}</p>
            </div>
          }
        >
          <RsvpScroll
            t={t}
            deadline={formatLongDate(wedding.rsvpDeadline, wedding.timeZone)}
            guestName={guest.name}
            maxGuests={guest.maxGuests}
            couple={`${bride.firstName} & ${groom.firstName}`}
          />
        </RsvpGate>
      </div>
    </section>
  );
}
