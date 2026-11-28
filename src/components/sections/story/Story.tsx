import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { OffscreenPause } from "@/components/shell/effects/OffscreenPause";
import { Sparkles } from "@/components/shell/effects/Sparkles";
import { StoryScroll } from "./StoryScroll";

// Two clouds sit exactly on the top border (half in Welcome, half in Story), each one a single cloud.
const CLOUDS = [
  {
    id: "c1",
    way: "ltr",
    edge: -3.25,
    w: 64,
    h: 6.5,
    o: 0.95,
    dur: 86,
    delay: 30,
  },
  {
    id: "c2",
    way: "ltr",
    edge: -2.5,
    w: 42,
    h: 5,
    o: 0.8,
    dur: 104,
    delay: 75,
  },
] as const;

// Section 2: the Tide Line. It starts in the same pale water blue Welcome ends with, brightens to white,
// then deepens slowly like the day moving on. A fine gold line runs down the middle with a pearl for each memory.
export function Story() {
  const t = templateData.labels.story;
  return (
    <section id="story" className="story" aria-labelledby="story-title">
      {CLOUDS.map((c) => (
        <span
          key={c.id}
          className={`fx-cloud fx-cloud-${c.way}`}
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
      <span className="s-rays" aria-hidden="true" />
      <span className="s-mist s-mist-a" aria-hidden="true" />
      <span className="s-mist s-mist-b" aria-hidden="true" />
      <span className="s-mist s-mist-c" aria-hidden="true" />
      <header className="s-head" data-reveal>
        <h2 id="story-title" className="s-heading">
          {t.eyebrow}
        </h2>
        <p className="s-tagline">{t.tagline}</p>
      </header>
      <Sparkles />
      <StoryScroll chapters={userData.story} />
      <OffscreenPause target="story" />
    </section>
  );
}
