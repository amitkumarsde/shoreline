import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import Image from "next/image";
import decor from "@/assets/celebrations_left_decor.webp";
import lanterns from "@/assets/lanterns.webp";
import { FitName } from "@/components/ui/FitName";
import { HeartsFlourish } from "@/components/ui/Ornament";
import { SeaBackdrop } from "@/components/ui/SeaBackdrop";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { formatLongDate } from "@/lib/dates";

// Section 11: the sign-off directly over the shared sea and marble floor, with celebrations' left decor on the left and lanterns on the right.
export function Closing({ guestName }: { guestName: string }) {
  const t = templateData.labels.closing;
  const { bride, groom, wedding } = userData;
  return (
    <section id="closing" className="closing" aria-labelledby="closing-title">
      <SeaBackdrop />
      <Image src={decor} alt="" className="cl-decor" sizes="42vw" />
      <Image src={lanterns} alt="" className="cl-lanterns" sizes="24vw" />
      <SectionTitle id="closing-title" eyebrow={t.eyebrow} title={t.title} />
      <div className="cl-card" data-reveal>
        <p className="cl-signoff">{t.signoff}</p>
        <FitName
          as="p"
          className="cl-names"
          text={`${bride.firstName} & ${groom.firstName}`}
        />
        <p className="cl-date">
          {formatLongDate(wedding.date, wedding.timeZone)}
        </p>
        <span className="e-rule" aria-hidden="true">
          <i />
        </span>
        <p className="cl-for-label">{t.specialFor}</p>
        <FitName as="p" className="cl-guest" text={guestName} />
      </div>
      <HeartsFlourish className="cl-flourish" />
      <p className="cl-credit">{templateData.credit}</p>
    </section>
  );
}
