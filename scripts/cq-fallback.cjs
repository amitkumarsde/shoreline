// Turbopack CSS loader (see next.config.ts). Older phones (iOS 15, Chrome before 105) do not know container units
// (cqw, cqh, ...). On a phone the container is the whole screen, so every such value gets a viewport-unit fallback in
// front of it. Browsers that know container units keep using the original value, so nothing changes for them.
const postcss = require("postcss");

const HAS_CQ = /\dcq(w|h|i|b|min|max)\b/;
const CQ = /(\d*\.?\d+)cq(w|h|i|b|min|max)\b/g;
const VIEWPORT = {
  w: "vw",
  h: "vh",
  i: "vw",
  b: "vh",
  min: "vmin",
  max: "vmax",
};
const toViewport = (value) => value.replace(CQ, (_, n, u) => n + VIEWPORT[u]);

module.exports = function cqFallback(source) {
  const root = postcss.parse(source);
  root.walkDecls((decl) => {
    if (!HAS_CQ.test(decl.value)) return;
    if (!decl.prop.startsWith("--")) {
      decl.cloneBefore({ value: toViewport(decl.value) });
      return;
    }
    // a custom property keeps any value, so its fallback goes in a block only older browsers read
    const rule = decl.parent;
    if (
      rule?.type !== "rule" ||
      (rule.parent?.type === "atrule" && rule.parent.name.endsWith("keyframes"))
    )
      return;
    const old = postcss.atRule({
      name: "supports",
      params: "not (width: 1cqw)",
    });
    old.append(
      postcss
        .rule({ selector: rule.selector })
        .append({ prop: decl.prop, value: toViewport(decl.value) }),
    );
    rule.after(old);
  });
  return root.toString();
};
