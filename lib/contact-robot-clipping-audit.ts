/** Dev-only: warn about ancestors that can clip absolutely positioned children. */

function canClip(el: Element, style: CSSStyleDeclaration): string | null {
  const reasons: string[] = [];

  const ox = style.overflowX;
  const oy = style.overflowY;
  const o = style.overflow;
  if (o === "hidden" || o === "scroll" || o === "auto") {
    reasons.push(`overflow:${o}`);
  }
  if (ox === "hidden" || ox === "scroll" || ox === "auto") {
    reasons.push(`overflow-x:${ox}`);
  }
  if (oy === "hidden" || oy === "scroll" || oy === "auto") {
    reasons.push(`overflow-y:${oy}`);
  }

  if (style.clipPath && style.clipPath !== "none") {
    reasons.push(`clip-path:${style.clipPath}`);
  }
  if (style.contain.includes("paint")) {
    reasons.push(`contain:${style.contain}`);
  }
  if (
    style.contentVisibility &&
    style.contentVisibility !== "visible"
  ) {
    reasons.push(`content-visibility:${style.contentVisibility}`);
  }

  return reasons.length > 0 ? reasons.join(", ") : null;
}

export function auditRobotClippingAncestors(start: Element | null) {
  if (process.env.NODE_ENV === "production" || !start) return;

  let node: Element | null = start.parentElement;
  while (node && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const reason = canClip(node, style);
    if (reason) {
      const tag =
        node instanceof HTMLElement
          ? `<${node.tagName.toLowerCase()}>`
          : node.nodeName;
      const cls =
        node instanceof HTMLElement && node.className
          ? String(node.className).slice(0, 120)
          : "";
      console.warn(
        `[RoamingRobot] Ancestor may clip the mascot: ${tag}`,
        reason,
        cls ? `class="${cls}"` : "",
      );
    }
    node = node.parentElement;
  }
}