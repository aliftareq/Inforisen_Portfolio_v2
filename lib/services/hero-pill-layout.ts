import type { ServicesHeroPill } from "@/types/services/page";

export const SERVICES_HERO_STAGE_WIDTH = 1920;
export const SERVICES_HERO_STAGE_HEIGHT = 882;
export const SERVICES_HERO_HEIGHT_PX = 882;
const SERVICES_HERO_PILL_LAYOUT_HEIGHT_PX = 920;
const SERVICES_HERO_PILL_BOTTOM_PAD_PX = 12;

const STAGE_CENTER_X = SERVICES_HERO_STAGE_WIDTH / 2;

export type HeroPillLayoutItem = {
  id: string;
  label: string;
  homeCenterX: number;
  homeCenterY: number;
  homeAngleRad: number;
  width: number;
  height: number;
  rotationDeg?: number;
};

export function scalePillTopPx(topPx: number) {
  return (topPx / SERVICES_HERO_PILL_LAYOUT_HEIGHT_PX) * SERVICES_HERO_HEIGHT_PX;
}

function pillVerticalExtent(pill: ServicesHeroPill) {
  const topPx = scalePillTopPx(pill.topPx);
  const boxScale = SERVICES_HERO_HEIGHT_PX / SERVICES_HERO_PILL_LAYOUT_HEIGHT_PX;
  const boxHeight = (pill.boxHeightPx ?? 54) * boxScale;
  return topPx + boxHeight;
}

export function servicesHeroPillTopOffset(pills: ServicesHeroPill[]) {
  const maxExtent = Math.max(...pills.map(pillVerticalExtent));
  return Math.max(
    0,
    SERVICES_HERO_HEIGHT_PX - SERVICES_HERO_PILL_BOTTOM_PAD_PX - maxExtent,
  );
}

function estimatePillWidth(label: string) {
  return Math.max(120, Math.min(280, label.length * 9 + 52));
}

export function buildHeroPillLayouts(pills: ServicesHeroPill[]): HeroPillLayoutItem[] {
  const topOffset = servicesHeroPillTopOffset(pills);
  const boxScale = SERVICES_HERO_HEIGHT_PX / SERVICES_HERO_PILL_LAYOUT_HEIGHT_PX;

  return pills.map((pill) => {
    const topPx = scalePillTopPx(pill.topPx) + topOffset;
    const height = (pill.boxHeightPx ?? 54) * (pill.boxHeightPx ? boxScale : 1);
    const width =
      pill.boxWidthPx != null
        ? pill.boxWidthPx * boxScale
        : estimatePillWidth(pill.label);
    const homeCenterX = STAGE_CENTER_X + pill.offsetX;
    const homeCenterY = topPx + height / 2;
    const rotationDeg = pill.rotationDeg ?? 0;

    return {
      id: pill.label,
      label: pill.label,
      homeCenterX,
      homeCenterY,
      homeAngleRad: (rotationDeg * Math.PI) / 180,
      width,
      height,
      rotationDeg: pill.rotationDeg,
    };
  });
}