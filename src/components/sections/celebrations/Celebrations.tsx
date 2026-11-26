import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { PearlDivider } from "@/components/ui/Ornament";
import { EventsCarousel } from "./EventsCarousel";

// Clouds along the top of Celebrations, drifting left to right like the clouds along the bottom of Countdown, so the
// cloud band carries on across the join. The first two sit exactly on the border with Countdown (half above it, half below), each one a single cloud.
const CLOUDS = [
  { id: "c1", edge: -3.25, w: 66, h: 6.5, o: 0.95, dur: 84, delay: 25 },
  { id: "c2", edge: -2.5, w: 44, h: 5, o: 0.8, dur: 100, delay: 70 },
  { id: "c3", edge: 5, w: 70, h: 7, o: 1, dur: 80, delay: 40 },
  { id: "c4", edge: 11, w: 48, h: 5, o: 0.75, dur: 105, delay: 90 },
  { id: "c5", edge: 16, w: 58, h: 6, o: 0.85, dur: 92, delay: 10 },
  { id: "c6", edge: 8, w: 36, h: 4, o: 0.6, dur: 125, delay: 55 },
] as const;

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
      {CLOUDS.map((c) => (
        <span
          key={c.id}
          className="fx-cloud fx-cloud-ltr"
          aria-hidden="true"
          style={{
            top: `${c.edge}cqh`,
            ["--w" as string]: `${c.w}cqw`,
            ["--h" as string]: `${c.h}cqh`,
            opacity: c.o,
            animationDuration: `${c.dur}s`,
            animationDelay: `-${c.delay}s`,
          }}
        />
      ))}
      <header className="e-head" data-reveal>
        <p className="e-eyebrow">{t.eyebrow}</p>
        <h2 id="celebrations-title" className="e-title">
          {t.title}
        </h2>
        <PearlDivider />
      </header>
      <EventsCarousel
        events={events}
        t={t}
        timeZone={wedding.timeZone}
        couple={`${bride.firstName} & ${groom.firstName}`}
      />
    </section>
  );
}
