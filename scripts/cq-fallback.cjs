// Turbopack CSS loader (see next.config.ts): fallbacks for older phones. Modern browsers read exactly what they did before.
//
// 1. Container units. Older phones (iOS 15, Chrome before 105) do not know container units (cqw, cqh, ...). On a phone
//    the container is the whole screen, so every such value gets a viewport-unit fallback in front of it.
// 2. Cascade layers. Tailwind puts its reset and utilities (sr-only, ...) inside @layer, which iOS 14 to 15.3 and Chrome
//    before 99 skip entirely. A copy without the layer wrappers is added for them only, in a block that every browser
//    with cascade layers ignores (each of them knows accent-color), in the same place, so the cascade order is kept.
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

function containerUnits(root) {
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
}

const NEWER_PSEUDO = /::(backdrop|file-selector-button)/;
const isLayer = (n) => n.type === "atrule" && n.name === "layer";

function unlayered(root) {
  // the layers in the order they were declared (that order decides which wins), each with all of its blocks
  const order = new Map();
  for (const n of root.nodes) {
    if (!isLayer(n)) continue;
    for (const name of n.params.split(",")) {
      const key = name.trim();
      if (!order.has(key)) order.set(key, []);
    }
    if (n.nodes?.length) order.get(n.params.trim()).push(n);
  }
  const blocks = [...order.values()].flat();
  if (!blocks.length) return;
  const old = postcss.atRule({
    name: "supports",
    params: "not (accent-color: red)",
  });
  for (const block of blocks) {
    for (const node of block.nodes) old.append(node.clone());
  }
  // these browsers drop a whole rule when one selector in it is unknown to them (e.g. ::backdrop before iOS 15.4)
  old.walkRules((rule) => {
    const known = rule.selectors.filter((s) => !NEWER_PSEUDO.test(s));
    if (known.length && known.length < rule.selectors.length)
      rule.selectors = known;
  });
  // in front of the first unlayered rule: layered styles always lose to unlayered ones
  const start = Math.min(...blocks.map((b) => root.index(b)));
  const first = root.nodes.findIndex(
    (n, i) => i > start && !isLayer(n) && n.type !== "comment",
  );
  if (first < 0) root.append(old);
  else root.nodes[first].before(old);
}

module.exports = function cssFallbacks(source) {
  const root = postcss.parse(source);
  containerUnits(root);
  unlayered(root);
  return root.toString();
};
