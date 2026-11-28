import { templateData } from "@content/template-data";
import { userData } from "@content/user-data";
import { OffscreenPause } from "@/components/shell/effects/OffscreenPause";
import { Sparkles } from "@/components/shell/effects/Sparkles";
import { PearlDivider } from "@/components/ui/Ornament";
import { FamilyGroup } from "./FamilyGroup";
import { FamilyKnot } from "./FamilyKnot";
import { FamilyPortraits } from "./FamilyPortraits";
import { FamilyReveal } from "./FamilyReveal";

// Clouds along the bottom of Family, drifting right to left like the clouds along the top of Countdown,
// so the cloud bank carries on across the join. Small, pale ones are slower and look further away.
const CLOUDS = [
  { id: "c1", edge: 0, w: 70, h: 7, o: 1, dur: 80, delay: 30 },
  { id: "c2", edge: 8, w: 48, h: 5, o: 0.8, dur: 105, delay: 75 },
  { id: "c3", edge: 13, w: 58, h: 6, o: 0.9, dur: 90, delay: 50 },
  { id: "c4", edge: 5, w: 36, h: 4, o: 0.65, dur: 125, delay: 100 },
  { id: "c5", edge: 18, w: 42, h: 4.5, o: 0.65, dur: 112, delay: 20 },
] as const;

// Two clouds sit exactly on the top border (half in Story, half in Family), each one a single cloud.
const TOP_CLOUDS = [
  {
    id: "t1",
    way: "rtl",
    edge: -3.25,
    w: 62,
    h: 6.5,
    o: 0.95,
    dur: 88,
    delay: 35,
  },
  {
    id: "t2",
    way: "rtl",
    edge: -2.5,
    w: 44,
    h: 5,
    o: 0.8,
    dur: 102,
    delay: 80,
  },
] as const;

// Section 3: the same sky as Story, carried on. Story’s gold line drops in through a slim gold arch, meets the two families
// (each in an arched white card), is tied into a knot, and carries on out of the bottom.
export function Family() {
  const { bride, groom } = userData;
  const t = templateData.labels.family;
  const inv = templateData.invocation;
  return (
    <section id="family" className="family" aria-labelledby="family-title">
      <span className="s-mist s-mist-a" aria-hidden="true" />
      <span className="s-mist s-mist-b" aria-hidden="true" />
      {CLOUDS.map((c) => (
        <span
          key={c.id}
          className="f-cloud"
          aria-hidden="true"
          style={{
            bottom: `${c.edge}cqh`,
            ["--w" as string]: `${c.w}cqw`,
            ["--h" as string]: `${c.h}cqh`,
            opacity: c.o,
            animationDuration: `${c.dur}s`,
            animationDelay: `-${c.delay}s`,
          }}
        />
      ))}
      {TOP_CLOUDS.map((c) => (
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
      <Sparkles flip />
      <span className="f-arch" aria-hidden="true" />
      <span className="f-spine" aria-hidden="true">
        <span className="f-spine-pearl" data-pearl />
      </span>
      <div className="f-inner">
        <p className="f-invocation" data-reveal>
          {inv.line}
        </p>
        <header className="f-head" data-reveal>
          <h2 id="family-title" className="f-title">
            {t.eyebrow}
          </h2>
          <PearlDivider />
        </header>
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
        <div className="f-union" aria-hidden="true">
          <svg
            className="f-mandala"
            viewBox="0 0 220 96"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="f-mandala-gold" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#f3dfa3" />
                <stop offset="0.5" stopColor="#c59b49" />
                <stop offset="1" stopColor="#8f6b2e" />
              </linearGradient>
            </defs>
            {/* Twin lineage threads curving from each family card into the sacred lotus */}
            <path
              className="f-lineage-thread"
              d="M34 0 C34 40, 76 42, 110 56"
              pathLength={1}
            />
            <path
              className="f-lineage-thread"
              d="M186 0 C186 40, 144 42, 110 56"
              pathLength={1}
            />
            <path
              className="f-union-arc"
              d="M20 92 A90 76 0 0 1 200 92"
              pathLength={1}
            />
            {/* Central 8-petal sacred lotus mandala */}
            <g className="f-lotus" transform="translate(110 56)">
              <circle r="21" className="f-lotus-ring" pathLength={1} />
              <circle r="13" className="f-lotus-ring" pathLength={1} />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <path
                  key={deg}
                  className="f-lotus-petal"
                  d="M0 -23 C6 -14, 6 -4, 0 0 C-6 -4, -6 -14, 0 -23 Z"
                  transform={`rotate(${deg})`}
                  pathLength={1}
                />
              ))}
              <circle r="3.5" className="f-lotus-core" />
            </g>
          </svg>
        </div>
        <FamilyKnot label={t.knot} />
        <p className="f-blessing" data-reveal>
          {inv.meaning}
        </p>
      </div>
      <span className="f-tail" aria-hidden="true" data-pearl />
      <FamilyPortraits />
      <FamilyReveal />
      <OffscreenPause target="family" />
    </section>
  );
}
