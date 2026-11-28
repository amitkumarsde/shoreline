import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { ChevronDown } from "lucide-react";
import { OffscreenPause } from "@/components/shell/effects/OffscreenPause";
import { Petals } from "@/components/shell/effects/Petals";
import { formatLongDate } from "@/lib/dates";
import { WelcomeFold } from "./WelcomeFold";
import { WelcomeFrame } from "./WelcomeFrame";
import { WelcomeNames } from "./WelcomeNames";
import { WelcomeScene } from "./WelcomeScene";
import { WelcomeTilt } from "./WelcomeTilt";

// Section 1: a closed invitation that unfolds. Its two doors open onto the arch with sky behind it; day, date, names, then a scroll cue.
export function Welcome() {
  const { bride, groom, wedding } = userData;
  const t = templateData.labels.welcome;
  return (
    <section id="top" className="welcome" aria-labelledby="welcome-title">
      <WelcomeScene />
      <WelcomeTilt />
      <Petals />
      <WelcomeFrame />
      <WelcomeFold />
      <div className="w-center">
        <p className="w-day">{t.day}</p>
        <p className="w-date">
          {formatLongDate(wedding.date, wedding.timeZone)}
        </p>
        <WelcomeNames
          bride={bride.firstName}
          groom={groom.firstName}
          replay={t.replay}
        />
        <p className="w-place">{wedding.place}</p>
      </div>
      <span className="w-cue" aria-hidden="true">
        <span className="w-cue-text">{t.scroll}</span>
        <ChevronDown className="w-cue-icon" size={20} strokeWidth={1.25} />
      </span>
      <OffscreenPause target="top" />
    </section>
  );
}
