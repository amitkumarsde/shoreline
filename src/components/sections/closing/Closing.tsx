import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ShoreBorder } from "@/components/ui/ShoreBorder";
import { formatLongDate } from "@/lib/dates";
import { ClosingMotion } from "./ClosingMotion";
import { ShareKeepsake } from "./ShareKeepsake";
import { WaterShimmer } from "./WaterShimmer";

// Section 11: the final keepsake invitation on deep sea-blue night, echoing the Opening's
// gold corners, faint monograms, couple's names and wedding date.
export function Closing({ guestName }: { guestName: string }) {
  const t = templateData.labels.closing;
  const { bride, groom, wedding } = userData;
  return (
    <section id="closing" className="closing" aria-labelledby="closing-title">
      <ShoreBorder fromColor="var(--bg-contacts)" flip />
      <div className="cl-depth" aria-hidden="true">
        <span className="cl-mono cl-mono-a">{bride.firstName[0]}</span>
        <span className="cl-mono cl-mono-b">{groom.firstName[0]}</span>
      </div>
      <span className="cl-corner cl-corner-tl" aria-hidden="true" />
      <span className="cl-corner cl-corner-tr" aria-hidden="true" />
      <span className="cl-corner cl-corner-bl" aria-hidden="true" />
      <span className="cl-corner cl-corner-br" aria-hidden="true" />

      <div className="cl-inner">
        <div className="cl-card">
          <svg
            className="cl-crest"
            viewBox="0 0 120 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 24C30 24 44 10 60 10C76 10 90 24 108 24"
              pathLength={1}
            />
            <path
              d="M28 24C40 24 48 16 60 16C72 16 80 24 92 24"
              pathLength={1}
            />
          </svg>
          <span className="cl-seal" aria-hidden="true" data-pearl />
          <SectionTitle
            id="closing-title"
            eyebrow={t.eyebrow}
            title={t.title}
            light
          />
          <p className="cl-signoff" data-reveal>
            {t.signoff}
          </p>
          <p className="cl-names">
            {bride.firstName} &amp; {groom.firstName}
          </p>
          <p className="cl-date">
            {formatLongDate(wedding.date, wedding.timeZone)}
          </p>
          <div className="cl-for" data-reveal>
            <span className="cl-rule" aria-hidden="true" />
            <p className="cl-for-label">{t.specialFor}</p>
            <p className="cl-guest">{guestName}</p>
          </div>
        </div>
        <ShareKeepsake couple={`${bride.firstName} & ${groom.firstName}`} />
        <p className="cl-credit">{templateData.credit}</p>
      </div>
      <WaterShimmer />
      <ClosingMotion />
    </section>
  );
}
