import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import type { Guest } from "@/components/Invitation";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ShoreBorder } from "@/components/ui/ShoreBorder";
import { formatLongDate } from "@/lib/dates";
import { RsvpScroll } from "./RsvpScroll";

// Section 8: a letter to the invitee on a paper scroll (code). Their answer rolls into a bottle.
export function Rsvp({ guest }: { guest: Guest }) {
  const t = templateData.labels.rsvp;
  const { bride, groom, wedding } = userData;
  const closed =
    Date.now() > Date.parse(`${wedding.rsvpDeadline}T23:59:59+05:30`);
  return (
    <section id="rsvp" className="rsvp" aria-labelledby="rsvp-title">
      <ShoreBorder fromColor="var(--bg-wishes)" />
      <SectionTitle id="rsvp-title" eyebrow={t.eyebrow} title={t.title} />
      <div className="r-wrap" data-reveal>
        {closed ? (
          <div className="r-scroll">
            <p className="r-closed">{t.closed}</p>
          </div>
        ) : (
          <RsvpScroll
            t={t}
            deadline={formatLongDate(wedding.rsvpDeadline, wedding.timeZone)}
            guestName={guest.name}
            maxGuests={guest.maxGuests}
            phone={wedding.supportContact.whatsapp}
            couple={`${bride.firstName} & ${groom.firstName}`}
          />
        )}
      </div>
    </section>
  );
}
