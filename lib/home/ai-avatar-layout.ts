import type { AiAvatarLabel, AiAvatarLine } from "@/types/home/ai-avatar";

/** Canvas px from line tip to pill anchor (past the diamond) */
const TIP_TO_PILL_GAP = 26;
const TIP_DIAMOND_RADIUS = 6;

export function aiAvatarLineUnitVector(line: AiAvatarLine) {
  const dx = line.tipX - line.headX;
  const dy = line.tipY - line.headY;
  const len = Math.hypot(dx, dy) || 1;
  return { ux: dx / len, uy: dy / len };
}

/** Pill anchor point in 1920×1070 canvas space — beyond tip along the connector */
export function aiAvatarLabelCanvasPosition(
  label: AiAvatarLabel,
  line: AiAvatarLine,
) {
  const { ux, uy } = aiAvatarLineUnitVector(line);
  const run = TIP_TO_PILL_GAP + TIP_DIAMOND_RADIUS;

  let x = line.tipX + ux * run;
  let y = line.tipY + uy * run;

  if (label.anchor === "center-x-bottom") {
    return { x, y };
  }

  if (label.anchor === "right-center-y") {
    return { x, y };
  }

  if (label.anchor === "left-center-y") {
    return { x, y };
  }

  return { x, y };
}