import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { StoryScroll } from "./StoryScroll";

// Section 2: our story. Sea and sky inside a gold arch; each memory opens inside a flower-wreathed circle as the guest scrolls.
export function Story() {
  const t = templateData.labels.story;
  return (
    <section id="story" className="story" aria-labelledby="story-title">
      <StoryScroll
        chapters={userData.story}
        eyebrow={t.eyebrow}
        tagline={t.tagline}
        hint={t.swipeHint}
      />
    </section>
  );
}
