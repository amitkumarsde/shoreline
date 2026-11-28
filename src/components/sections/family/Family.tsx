import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { CloudBank } from "@/components/shell/effects/Clouds";
import { Sparkles } from "@/components/shell/effects/Sparkles";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FamilyGroup } from "./FamilyGroup";
import { FamilyKnot } from "./FamilyKnot";

// Section 3: the same sky as Story, carried on. Story’s gold line drops in through a slim gold arch, meets the two families
// (each in an arched white card), is tied into a knot, and carries on out of the bottom.
export function Family() {
  const { bride, groom } = userData;
  const t = templateData.labels.family;
  return (
    <section id="family" className="family" aria-labelledby="family-title">
      <CloudBank reverse />
      <CloudBank anchor="bottom" className="f-cloud" />
      <Sparkles flip />
      <div className="f-inner">
        <SectionTitle id="family-title" eyebrow={t.eyebrow} title={t.title} />
        <div className="f-groups" data-reveal>
          <FamilyGroup
            side="l"
            role={t.groom}
            name={groom.fullName}
            childOf={t.sonOf}
            parents={groom.parents}
            grandchildOf={t.grandsonOf}
            grandparents={groom.grandparents}
            siblingsLabel={t.siblings}
            siblings={groom.siblings}
          />
          <FamilyGroup
            side="r"
            role={t.bride}
            name={bride.fullName}
            childOf={t.daughterOf}
            parents={bride.parents}
            grandchildOf={t.granddaughterOf}
            grandparents={bride.grandparents}
            siblingsLabel={t.siblings}
            siblings={bride.siblings}
          />
        </div>
        <FamilyKnot label={t.knot} />
      </div>
    </section>
  );
}
