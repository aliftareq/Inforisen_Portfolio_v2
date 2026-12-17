import type { DropPill } from "@/components/drop-pills";

/** Reference viewport width for `MOBILE_PILL_HOME_SCREEN_375` (screen px). */
export const MOBILE_PILL_HOME_BASE_WIDTH_PX = 375;

type MobilePillHomeScreen = { dx: number; bottom: number; rot: number };

/** Screen px at 375px-wide hero — pill centre from hero centre (dx) and hero bottom (bottom). */
export const MOBILE_PILL_HOME_SCREEN_375: Record<string, MobilePillHomeScreen> = {
  "Branding & Identity": { dx: 5.5, bottom: 119.9, rot: 0 },
  "Product Design": { dx: -85.9, bottom: 107.9, rot: 2 },
  "Visual Design": { dx: 95.0, bottom: 110.6, rot: 0 },
  "Digital Strategy": { dx: -4.5, bottom: 86.0, rot: -10 },
  "Interaction Design": { dx: -96.4, bottom: 78.0, rot: 0 },
  "Web Development": { dx: 84.9, bottom: 76.5, rot: 15 },
  "Creative Direction": { dx: 33.2, bottom: 54.2, rot: 5 },
  "Content Strategy": { dx: -62.0, bottom: 48.8, rot: -5 },
  "Motion Design": { dx: 139.1, bottom: 33.5, rot: 12 },
  "UI/UX Design": { dx: -142.0, bottom: 25.0, rot: -12 },
  "Graphic Design": { dx: 62.0, bottom: 22.5, rot: 5 },
  "Marketing & SEO": { dx: -26.9, bottom: 20.0, rot: 0 },
};

/** Below 375px width: scale dx and bottom by width / 375. */
export function mobilePillHomeNarrowFactor(viewportWidthPx: number) {
  return viewportWidthPx < MOBILE_PILL_HOME_BASE_WIDTH_PX
    ? viewportWidthPx / MOBILE_PILL_HOME_BASE_WIDTH_PX
    : 1;
}

/**
 * Mobile-only fixed homes. Stage: `x` = offset from stage centre, `y` = centre Y from stage top.
 */
export function layoutPhonePillHomes(
  pills: DropPill[],
  _stageWidth: number,
  stageHeight: number,
  scale: number,
  viewportWidthPx: number = MOBILE_PILL_HOME_BASE_WIDTH_PX,
): DropPill[] {
  const factor = mobilePillHomeNarrowFactor(viewportWidthPx);

  return pills.map((pill) => {
    const spec = MOBILE_PILL_HOME_SCREEN_375[pill.label];
    if (!spec) return pill;

    const dx = spec.dx * factor;
    const bottom = spec.bottom * factor;

    return {
      ...pill,
      x: dx / scale,
      y: stageHeight - bottom / scale,
      rotate: spec.rot,
    };
  });
}