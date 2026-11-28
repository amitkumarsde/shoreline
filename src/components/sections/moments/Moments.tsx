import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ShoreBorder } from "@/components/ui/ShoreBorder";
import { MomentsGrid } from "./MomentsGrid";

// Section 9: the couple's photos as prints on soft white, opening full screen.
export function Moments() {
  const t = templateData.labels.moments;
  const { gallery } = userData;
  return (
    <section id="moments" className="moments" aria-labelledby="moments-title">
      <ShoreBorder fromColor="var(--bg-rsvp)" flip />
      <SectionTitle id="moments-title" eyebrow={t.eyebrow} title={t.title} />
      <div data-reveal>
        {gallery.length ? (
          <MomentsGrid moments={gallery} t={t} />
        ) : (
          <p className="wi-empty">{t.empty}</p>
        )}
      </div>
    </section>
  );
}
