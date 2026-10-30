import React from "react";

// Legacy configuration contains small HTML fragments (badges, emphasis, row actions).
// Parse these into React elements, with a fixed action allowlist; never execute HTML scripts.
const allowed = new Set([
  "span",
  "strong",
  "b",
  "em",
  "i",
  "div",
  "br",
  "p",
  "button",
  "a",
  "small",
]);
export default function RichText({ html, actions = {} }) {
  const doc = new DOMParser().parseFromString(String(html ?? ""), "text/html");
  function convert(node, key) {
    if (node.nodeType === 3) return node.textContent;
    if (node.nodeType !== 1 || !allowed.has(node.tagName.toLowerCase()))
      return null;
    const props = { key };
    if (node.className) props.className = node.className;
    if (node.getAttribute("style"))
      props.style = Object.fromEntries(
        Array.from(node.style).map((k) => [
          k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()),
          node.style.getPropertyValue(k),
        ]),
      );
    const call = node.getAttribute("onclick") || "";
    const match = call.match(
      /^(openForm|openRec|showTrail)\('([^']+)'(?:,this)?\)$/,
    );
    if (match)
      props.onClick = (e) => actions[match[1]]?.(match[2], e.currentTarget);
    return React.createElement(
      node.tagName.toLowerCase(),
      props,
      ...Array.from(node.childNodes).map((n, i) => convert(n, i)),
    );
  }
  return <>{Array.from(doc.body.childNodes).map((n, i) => convert(n, i))}</>;
}
