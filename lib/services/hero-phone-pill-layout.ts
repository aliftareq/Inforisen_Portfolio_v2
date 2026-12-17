import type { DropPill } from "@/components/drop-pills";

const DESKTOP_H = 882;
/** Matches phone `.hero-drop-pill` height target on screen (see services-page-hero.css). */
const PILL_HEIGHT_SCREEN_PX = 28;
const BOTTOM_INSET_SCREEN_PX = 6;
const STAGE_EDGE_PAD_SCREEN_PX = 8;

function estimatePillWidthScreenPx(label: string) {
  return Math.ceil(label.length * 6.5 + 22);
}

/** Keep desktop x unless the pill would clip past the stage (screen edge after scale). */
function clampHomeXToStage(
  placed: DropPill[],
  stageWidth: number,
  scale: number,
) {
  const pad = STAGE_EDGE_PAD_SCREEN_PX / scale;
  const centerX = stageWidth / 2;

  for (const p of placed) {
    const halfW = estimatePillWidthScreenPx(p.label) / scale / 2;
    const absX = centerX + p.x;
    const clamped = Math.min(
      stageWidth - pad - halfW,
      Math.max(pad + halfW, absX),
    );
    p.x = clamped - centerX;
  }
}

/**
 * Mobile-only: desktop scatter homes + bottom anchor (no layout redesign).
 */
export function layoutPhonePillHomes(
  pills: DropPill[],
  stageWidth: number,
  stageHeight: number,
  scale: number,
): DropPill[] {
  const yOffset = stageHeight - DESKTOP_H;
  const pillH = PILL_HEIGHT_SCREEN_PX / scale;
  const placed = pills.map((p) => ({
    ...p,
    x: p.x,
    y: p.y + yOffset,
  }));

  clampHomeXToStage(placed, stageWidth, scale);

  const floor = stageHeight - BOTTOM_INSET_SCREEN_PX / scale;
  const maxBottom = Math.max(...placed.map((p) => p.y + pillH / 2));
  const dy = floor - maxBottom;
  if (Math.abs(dy) > 0.25) {
    for (const p of placed) p.y += dy;
  }

  return placed;
}