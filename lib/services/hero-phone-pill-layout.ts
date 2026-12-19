import type { DropPill } from "@/components/drop-pills";

/** Reference viewport width for `MOBILE_PILL_HOME_SCREEN_375` (screen px). */
export const MOBILE_PILL_HOME_BASE_WIDTH_PX = 375;

type MobilePillHomeScreen = { dx: number; rot: number };

/** Screen px at 375px-wide hero — pill centre offset from hero centre (dx). Y uses desktop layout. */
export const MOBILE_PILL_HOME_SCREEN_375: Record<string, MobilePillHomeScreen> = {
  "Branding & Identity": { dx: 5.5, rot: 0 },
  "Product Design": { dx: -85.9, rot: 2 },
  "Visual Design": { dx: 95.0, rot: 0 },
  "Digital Strategy": { dx: -4.5, rot: -10 },
  "Interaction Design": { dx: -96.4, rot: 0 },
  "Web Development": { dx: 84.9, rot: 15 },
  "Creative Direction": { dx: 33.2, rot: 5 },
  "Content Strategy": { dx: -62.0, rot: -5 },
  "Motion Design": { dx: 139.1, rot: 12 },
  "UI/UX Design": { dx: -142.0, rot: -12 },
  "Graphic Design": { dx: 62.0, rot: 5 },
  "Marketing & SEO": { dx: -26.9, rot: 0 },
};

/** Below 375px width: scale dx and bottom by width / 375. */
export function mobilePillHomeNarrowFactor(viewportWidthPx: number) {
  return viewportWidthPx < MOBILE_PILL_HOME_BASE_WIDTH_PX
    ? viewportWidthPx / MOBILE_PILL_HOME_BASE_WIDTH_PX
    : 1;
}

/**
 * Mobile-only horizontal homes (desktop-derived `y` + `yOffset` from hero pill stage).
 * Stage: `x` = offset from stage centre in logical px.
 */
export function layoutPhonePillHomes(
  pills: DropPill[],
  _stageWidth: number,
  _stageHeight: number,
  scale: number,
  viewportWidthPx: number = MOBILE_PILL_HOME_BASE_WIDTH_PX,
): DropPill[] {
  const factor = mobilePillHomeNarrowFactor(viewportWidthPx);

  return pills.map((pill) => {
    const spec = MOBILE_PILL_HOME_SCREEN_375[pill.label];
    if (!spec) return pill;

    return {
      ...pill,
      x: (spec.dx * factor) / scale,
      rotate: spec.rot,
    };
  });
}