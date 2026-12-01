import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { RotateCw } from "lucide-react";
import Image from "next/image";
import roses from "@/assets/flowers_2.webp";
import { Hint } from "@/components/ui/Hint";
import { SeaBackdrop } from "@/components/ui/SeaBackdrop";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FamilyGroup } from "./FamilyGroup";
import { FamilyScroll } from "./FamilyScroll";

// Section 3: the two families on one turning cream card (bride on front, groom on back), on a bright sea with roses in the corners.
export function Family() {
  const { bride, groom } = userData;
  const t = templateData.labels.family;
  return (
    <section id="family" className="family" aria-labelledby="family-title">
      <FamilyScroll brideLabel={t.bride} groomLabel={t.groom}>
        <div className="f-panel">
          <SeaBackdrop />
          <Image
            src={roses}
            alt=""
            className="f-roses f-roses-l"
            sizes="46vw"
          />
          <Image
            src={roses}
            alt=""
            className="f-roses f-roses-r"
            sizes="46vw"
          />
          <div className="f-inner">
            <SectionTitle
              id="family-title"
              eyebrow={t.eyebrow}
              title={t.title}
            />
            <div className="f-groups">
              <div className="f-card-scene">
                <div className="f-card-flip">
                  <FamilyGroup
                    face="front"
                    role={t.bride}
                    name={bride.fullName}
                    childOf={t.daughterOf}
                    parents={bride.parents}
                    grandchildOf={t.granddaughterOf}
                    grandparents={bride.grandparents}
                    siblingsLabel={t.siblings}
                    siblings={bride.siblings}
                  />
                  <FamilyGroup
                    face="back"
                    role={t.groom}
                    name={groom.fullName}
                    childOf={t.sonOf}
                    parents={groom.parents}
                    grandchildOf={t.grandsonOf}
                    grandparents={groom.grandparents}
                    siblingsLabel={t.siblings}
                    siblings={groom.siblings}
                  />
                </div>
              </div>
              <button
                type="button"
                className="f-turn-btn"
                aria-pressed="false"
                aria-label="Turn card between bride and groom family"
              >
                <RotateCw aria-hidden="true" />
                <span>{t.groom}</span>
              </button>
            </div>
          </div>
          <Hint text={t.turnHint} kind="turn" />
        </div>
      </FamilyScroll>
    </section>
  );
}
