import Image from "next/image";
import blossom from "@/assets/card_blossom_left.webp";
import { FitName } from "@/components/ui/FitName";
import { ShellMark } from "@/components/ui/Ornament";

// One side of the family on a cream card: the bride or groom, their parents, grandparents and siblings.
type Props = {
  face: "front" | "back";
  role: string;
  name: string;
  childOf: string;
  parents: string[];
  grandchildOf: string;
  grandparents: string[];
  siblingsLabel: string;
  siblings: string[];
};

/** Full names side by side: "Anita Rai & Rohan Rai". */
function pair(names: string[]) {
  return names.join(" & ");
}

// A thin gold line with a small diamond, between the parts of a card.
function Rule() {
  return (
    <span className="f-rule" aria-hidden="true">
      <i />
    </span>
  );
}

export function FamilyGroup(p: Props) {
  return (
    <div className={`f-group f-face f-face-${p.face}`}>
      <span className="ornate-shape" aria-hidden="true">
        <span className="ornate-card" />
        <span className="ornate-bump" />
      </span>
      <Image
        src={blossom}
        alt=""
        className="f-blossom f-blossom-l"
        sizes="30vw"
      />
      <Image
        src={blossom}
        alt=""
        className="f-blossom f-blossom-r"
        sizes="30vw"
      />
      <ShellMark className="ornate-crest" />
      <span className="f-role">{p.role}</span>
      <FitName className="f-name" text={p.name} />
      <Rule />
      <span className="f-of">{p.childOf}</span>
      <span className="f-parents">{pair(p.parents)}</span>
      {p.grandparents.length > 0 && (
        <>
          <Rule />
          <span className="f-of">{p.grandchildOf}</span>
          <span className="f-parents">{pair(p.grandparents)}</span>
        </>
      )}
      {p.siblings.length > 0 && (
        <>
          <Rule />
          <span className="f-of">{p.siblingsLabel}</span>
          <span className="f-parents">{p.siblings.join(", ")}</span>
        </>
      )}
      <ShellMark className="ornate-seal" />
    </div>
  );
}
