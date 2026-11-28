import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { ShoreBorder } from "@/components/ui/ShoreBorder";
import { VenueActions } from "./VenueActions";
import { VenueMap } from "./VenueMap";
import { VenueMotion } from "./VenueMotion";
import { VenueTravel } from "./VenueTravel";

// Section 6: the venue on a map in an arch-shaped window; a pin drops on it. Then the name and address, two icons
// (copy the address, directions), and the ways to get there, swiped one at a time.
export function Venue() {
  const t = templateData.labels.venue;
  const { events, travel, wedding } = userData;
  const main =
    events.find((e) => e.start.startsWith(wedding.date)) ?? events[0];
  const v = main.venue;
  return (
    <section id="venue" className="venue" aria-labelledby="venue-title">
      <ShoreBorder fromColor="var(--bg-celebrations)" />
      <div className="v-frame">
        <span className="v-tick v-tick-tl" aria-hidden="true" />
        <span className="v-tick v-tick-tr" aria-hidden="true" />
        <span className="v-tick v-tick-bl" aria-hidden="true" />
        <span className="v-tick v-tick-br" aria-hidden="true" />
        <VenueMap />
      </div>
      <div className="v-text">
        <header className="v-head" data-reveal>
          <p className="v-eyebrow">{t.eyebrow}</p>
          <h2 id="venue-title" className="v-name">
            {v.name}
          </h2>
          <p className="v-address">{v.address}</p>
        </header>
        <VenueActions
          address={`${v.name}, ${v.address}`}
          mapsQuery={v.mapsQuery}
          t={t}
        />
        <VenueTravel routes={travel} title={t.getThere} />
      </div>
      <VenueMotion />
    </section>
  );
}
