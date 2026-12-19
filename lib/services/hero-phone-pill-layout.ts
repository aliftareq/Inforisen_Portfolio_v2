import type { DropPill } from "@/components/drop-pills";

/** Reference viewport width for `MOBILE_PILL_HOME_SCREEN_375` (screen px). */
export const MOBILE_PILL_HOME_BASE_WIDTH_PX = 375;

/** Screen px gap between neighbouring pills on phone — edit to loosen or tighten. */
export const PHONE_PILL_GAP_SCREEN_PX = 4;

export type PhonePillSize = { w: number; h: number };

type MobilePillHomeScreen = { dx: number; rot: number; bottom: number };

/**
 * Screen px at 375px-wide hero: `dx` = centre offset from hero centre;
 * `bottom` = hero bottom to pill centre; `rot` = degrees.
 */
export const MOBILE_PILL_HOME_SCREEN_375: Record<string, MobilePillHomeScreen> = {
  "Branding & Identity": { dx: 5.5, rot: 0, bottom: 119.9 },
  "Product Design": { dx: -85.9, rot: 2, bottom: 107.9 },
  "Visual Design": { dx: 95.0, rot: 0, bottom: 110.6 },
  "Digital Strategy": { dx: -4.5, rot: -10, bottom: 86.0 },
  "Interaction Design": { dx: -96.4, rot: 0, bottom: 78.0 },
  "Web Development": { dx: 84.9, rot: 15, bottom: 76.5 },
  "Creative Direction": { dx: 33.2, rot: 5, bottom: 54.2 },
  "Content Strategy": { dx: -62.0, rot: -5, bottom: 48.8 },
  "Motion Design": { dx: 139.1, rot: 12, bottom: 33.5 },
  "UI/UX Design": { dx: -142.0, rot: -12, bottom: 25.0 },
  "Graphic Design": { dx: 62.0, rot: 5, bottom: 22.5 },
  "Marketing & SEO": { dx: -26.9, rot: 0, bottom: 20.0 },
};

/** Below 375px width: scale dx and bottom by width / 375. */
export function mobilePillHomeNarrowFactor(viewportWidthPx: number) {
  return viewportWidthPx < MOBILE_PILL_HOME_BASE_WIDTH_PX
    ? viewportWidthPx / MOBILE_PILL_HOME_BASE_WIDTH_PX
    : 1;
}

function capsuleHalfLen(w: number, h: number) {
  const r = h / 2;
  return { r, halfLen: Math.max(0, w / 2 - r) };
}

function capsuleSegmentEndpoints(
  cx: number,
  cy: number,
  angleRad: number,
  halfLen: number,
) {
  const c = Math.cos(angleRad);
  const s = Math.sin(angleRad);
  return {
    x1: cx - c * halfLen,
    y1: cy - s * halfLen,
    x2: cx + c * halfLen,
    y2: cy + s * halfLen,
  };
}

/** Shortest distance between two segments in the plane. */
function segmentSegmentDistance(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
  x4: number,
  y4: number,
): number {
  const ux = x2 - x1;
  const uy = y2 - y1;
  const vx = x4 - x3;
  const vy = y4 - y3;
  const wx = x1 - x3;
  const wy = y1 - y3;

  const a = ux * ux + uy * uy;
  const b = ux * vx + uy * vy;
  const c = vx * vx + vy * vy;
  const d = ux * wx + uy * wy;
  const e = vx * wx + vy * wy;
  const denom = a * c - b * b;

  let sc: number;
  let tc: number;

  if (denom < 1e-10) {
    sc = 0;
    tc = b > c ? d / b : e / c;
  } else {
    sc = (b * e - c * d) / denom;
    tc = (a * e - b * d) / denom;
  }

  sc = Math.max(0, Math.min(1, sc));
  tc = Math.max(0, Math.min(1, tc));

  const px = x1 + sc * ux;
  const py = y1 + sc * uy;
  const qx = x3 + tc * vx;
  const qy = y3 + tc * vy;
  return Math.hypot(px - qx, py - qy);
}

function capsuleClearance(
  cx1: number,
  cy1: number,
  angle1: number,
  w1: number,
  h1: number,
  cx2: number,
  cy2: number,
  angle2: number,
  w2: number,
  h2: number,
): number {
  const c1 = capsuleHalfLen(w1, h1);
  const c2 = capsuleHalfLen(w2, h2);
  const s1 = capsuleSegmentEndpoints(cx1, cy1, angle1, c1.halfLen);
  const s2 = capsuleSegmentEndpoints(cx2, cy2, angle2, c2.halfLen);
  const segDist = segmentSegmentDistance(s1.x1, s1.y1, s1.x2, s1.y2, s2.x1, s2.y1, s2.x2, s2.y2);
  return segDist - c1.r - c2.r;
}

function capsuleMaxY(cx: number, cy: number, angleRad: number, w: number, h: number) {
  const { r, halfLen } = capsuleHalfLen(w, h);
  const c = Math.cos(angleRad);
  const s = Math.sin(angleRad);
  const nx = -s;
  const ny = c;
  const pts: [number, number][] = [
    [cx - c * halfLen, cy - s * halfLen],
    [cx + c * halfLen, cy + s * halfLen],
    [cx - c * halfLen + nx * r, cy - s * halfLen + ny * r],
    [cx - c * halfLen - nx * r, cy - s * halfLen - ny * r],
    [cx + c * halfLen + nx * r, cy + s * halfLen + ny * r],
    [cx + c * halfLen - nx * r, cy + s * halfLen - ny * r],
  ];
  let maxY = -Infinity;
  for (const [, py] of pts) maxY = Math.max(maxY, py);
  return maxY;
}

/**
 * Safety net: nudge pill centres up only when rendered size breaks `GAP` clearance.
 * Processes bottom → top; only moves the upper pill away from pills already placed below.
 */
export function packPhonePillHomesY(
  pills: DropPill[],
  sizes: PhonePillSize[],
  stageWidth: number,
  stageHeight: number,
  scale: number,
): DropPill[] {
  const GAP = PHONE_PILL_GAP_SCREEN_PX / scale;
  const bottomPad = 6 / scale;
  const centerX = stageWidth / 2;

  const result = pills.map((pill) => ({ ...pill }));
  const order = result
    .map((_, index) => index)
    .sort((a, b) => result[b]!.y - result[a]!.y);

  const placedBelow: number[] = [];

  for (const index of order) {
    const pill = result[index]!;
    const size = sizes[index];
    if (!size?.w || !size?.h) {
      placedBelow.push(index);
      continue;
    }

    let { y } = pill;
    const angleRad = ((pill.rotate ?? 0) * Math.PI) / 180;
    const cx = centerX + pill.x;

    for (let pass = 0; pass < 48; pass++) {
      let shiftUp = 0;
      for (const belowIndex of placedBelow) {
        const below = result[belowIndex]!;
        const belowSize = sizes[belowIndex]!;
        if (!belowSize?.w || !belowSize?.h) continue;
        const belowAngle = ((below.rotate ?? 0) * Math.PI) / 180;
        const clearance = capsuleClearance(
          cx,
          y,
          angleRad,
          size.w,
          size.h,
          centerX + below.x,
          below.y,
          belowAngle,
          belowSize.w,
          belowSize.h,
        );
        if (clearance < GAP) {
          shiftUp = Math.max(shiftUp, GAP - clearance);
        }
      }
      if (shiftUp <= 1e-4) break;
      y -= shiftUp;
    }

    result[index] = { ...pill, y };
    placedBelow.push(index);
  }

  let maxBottom = 0;
  for (let index = 0; index < result.length; index++) {
    const pill = result[index]!;
    const size = sizes[index];
    if (!size?.w || !size?.h) continue;
    const angleRad = ((pill.rotate ?? 0) * Math.PI) / 180;
    maxBottom = Math.max(
      maxBottom,
      capsuleMaxY(centerX + pill.x, pill.y, angleRad, size.w, size.h),
    );
  }

  const bottomLimit = stageHeight - bottomPad;
  if (maxBottom > bottomLimit) {
    const shift = maxBottom - bottomLimit;
    for (let index = 0; index < result.length; index++) {
      result[index] = { ...result[index]!, y: result[index]!.y - shift };
    }
  }

  return result;
}

function layoutPhonePillHomesX(
  pills: DropPill[],
  stageHeight: number,
  scale: number,
  viewportWidthPx: number,
): DropPill[] {
  const factor = mobilePillHomeNarrowFactor(viewportWidthPx);

  return pills.map((pill) => {
    const spec = MOBILE_PILL_HOME_SCREEN_375[pill.label];
    if (!spec) return { ...pill };

    return {
      ...pill,
      x: (spec.dx * factor) / scale,
      rotate: spec.rot,
      y: stageHeight - (spec.bottom * factor) / scale,
    };
  });
}

/**
 * Mobile pill homes: `x` offset from stage centre; `y` from `bottom` table (screen px @ 375).
 * When `sizes` are provided, `packPhonePillHomesY` enforces `PHONE_PILL_GAP_SCREEN_PX` after the `bottom` table.
 */
export function layoutPhonePillHomes(
  pills: DropPill[],
  stageWidth: number,
  stageHeight: number,
  scale: number,
  viewportWidthPx: number = MOBILE_PILL_HOME_BASE_WIDTH_PX,
  sizes?: PhonePillSize[],
): DropPill[] {
  const withX = layoutPhonePillHomesX(pills, stageHeight, scale, viewportWidthPx);
  if (!sizes?.length || sizes.length !== pills.length) {
    return withX;
  }
  return packPhonePillHomesY(withX, sizes, stageWidth, stageHeight, scale);
}