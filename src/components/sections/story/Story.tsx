import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { CloudBank } from "@/components/shell/effects/Clouds";
import { OffscreenPause } from "@/components/shell/effects/OffscreenPause";
import { Sparkles } from "@/components/shell/effects/Sparkles";
import { StoryScroll } from "./StoryScroll";

// Section 2: the Tide Line. It starts in the same pale water blue Welcome ends with, brightens to white,
// then deepens slowly like the day moving on. A fine gold line runs down the middle with a pearl for each memory.
export function Story() {
  const t = templateData.labels.story;
  return (
    <section id="story" className="story" aria-labelledby="story-title">
      <CloudBank />
      <span className="s-rays" aria-hidden="true" />
      <span className="s-mist s-mist-a" aria-hidden="true" />
      <span className="s-mist s-mist-b" aria-hidden="true" />
      <span className="s-mist s-mist-c" aria-hidden="true" />
      <Sparkles />
      <StoryScroll
        chapters={userData.story}
        eyebrow={t.eyebrow}
        tagline={t.tagline}
      />
      <OffscreenPause target="story" />
    </section>
  );
}
