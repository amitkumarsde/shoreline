import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { ChevronDown } from "lucide-react";
import { Petals } from "@/components/shell/effects/Petals";
import { HeartsDivider, ShellDivider } from "@/components/ui/Ornament";
import { WelcomeFold } from "./WelcomeFold";
import { WelcomeFrame } from "./WelcomeFrame";
import { WelcomeNames } from "./WelcomeNames";
import { WelcomeScene } from "./WelcomeScene";
import { WelcomeTilt } from "./WelcomeTilt";

// Section 1: a closed invitation that unfolds onto an arch with sea behind it. Its own heading (not the shared one),
// the names, the place, then a scroll cue.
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
        <p className="w-eyebrow">{t.eyebrow}</p>
        <ShellDivider className="w-div w-div-a" />
        <p className="w-title">{t.title}</p>
        <p className="w-invite">{t.invite}</p>
        <HeartsDivider className="w-div w-div-b" />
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
    </section>
  );
}
