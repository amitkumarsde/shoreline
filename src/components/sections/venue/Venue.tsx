import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { VenueActions } from "./VenueActions";
import { VenueMap } from "./VenueMap";
import { VenueTravel } from "./VenueTravel";

// Section 6: the venue photo in a fine gold frame; a pin drops on the venue.
// Name, address and how to get there stay simple.
export function Venue() {
  const t = templateData.labels.venue;
  const { events, travel, wedding } = userData;
  const main =
    events.find((e) => e.start.startsWith(wedding.date)) ?? events[0];
  const v = main.venue;
  return (
    <section id="venue" className="venue" aria-labelledby="venue-title">
      <div className="v-frame">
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
    </section>
  );
}
