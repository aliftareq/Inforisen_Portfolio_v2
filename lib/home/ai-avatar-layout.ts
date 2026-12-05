import type { AiAvatarLabel, AiAvatarLine } from "@/types/home/ai-avatar";

/** Canvas px from line tip to pill anchor (along tip tangent, past the diamond) */
const TIP_TO_PILL_GAP = 26;
const TIP_DIAMOND_RADIUS = 6;

/** Last path segment direction (tip approach), continued past the diamond */
function aiAvatarTipUnitVector(line: AiAvatarLine) {
  const nums = line.d.match(/-?[\d.]+(?:e[-+]?\d+)?/gi)?.map(Number);
  if (nums && nums.length >= 4) {
    const n = nums.length;
    const x1 = nums[n - 4]!;
    const y1 = nums[n - 3]!;
    const x2 = nums[n - 2]!;
    const y2 = nums[n - 1]!;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len > 1e-6) {
      return { ux: dx / len, uy: dy / len };
    }
  }

  const dx = line.tipX - line.headX;
  const dy = line.tipY - line.headY;
  const len = Math.hypot(dx, dy) || 1;
  return { ux: dx / len, uy: dy / len };
}

/** Fine-tune in canvas px (not cached — applied every frame at rest) */
const PILL_NUDGE_PX: Record<string, { dx: number; dy: number }> = {
  chatbot: { dx: 0, dy: 8 },
  "voice-top": { dx: 0, dy: 5 },
  "assistant-right": { dx: 0, dy: 5 },
  integration: { dx: 28, dy: 0 },
  automation: { dx: -28, dy: 0 },
  "voice-lower": { dx: 28, dy: 0 },
  support: { dx: -28, dy: 0 },
};

/** Pill anchor point in 1920×1070 canvas space — beyond tip along the connector */
export function aiAvatarLabelCanvasPosition(
  label: AiAvatarLabel,
  line: AiAvatarLine,
) {
  const { ux, uy } = aiAvatarTipUnitVector(line);
  const run = TIP_TO_PILL_GAP + TIP_DIAMOND_RADIUS;

  let x = line.tipX + ux * run;
  let y = line.tipY + uy * run;

  const nudge = PILL_NUDGE_PX[label.id];
  if (nudge) {
    x += nudge.dx;
    y += nudge.dy;
  }

  return { x, y };
}