// One side of the family: the bride or groom, their parents, grandparents and siblings.
type Props = {
  side: "l" | "r";
  role: string;
  name: string;
  childOf: string;
  parents: string[];
  grandchildOf: string;
  grandparents: string[];
  siblingsLabel: string;
  siblings: string[];
};

/** "Divya & Vikram Raj" when both share a family name, else "A & B". */
function pair(names: string[]) {
  if (names.length !== 2) return names.join(", ");
  const [a, b] = names.map((n) => n.trim().split(" "));
  const last = a.at(-1);
  if (a.length > 1 && last === b.at(-1))
    return `${a.slice(0, -1).join(" ")} & ${b.join(" ")}`;
  return names.join(" & ");
}

export function FamilyGroup(p: Props) {
  return (
    <div className={`f-group f-group-${p.side}`}>
      <span className="f-role">{p.role}</span>
      <span className="f-name">{p.name}</span>
      <span className="f-of">{p.childOf}</span>
      <span className="f-parents">{pair(p.parents)}</span>
      {p.grandparents.length > 0 && (
        <>
          <span className="f-of">{p.grandchildOf}</span>
          <span className="f-small">{pair(p.grandparents)}</span>
        </>
      )}
      {p.siblings.length > 0 && (
        <>
          <span className="f-of">{p.siblingsLabel}</span>
          <span className="f-small">{p.siblings.join(", ")}</span>
        </>
      )}
    </div>
  );
}
