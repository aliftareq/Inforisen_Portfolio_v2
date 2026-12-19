/** Track in card-local coordinates: card top-left is (0, 0). */

export type Rect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export type EdgeOffsets = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

export type TrackGeometry = {
  perimeter: number;
  /** Roaming path along the top edge only (straight + shoulder arcs). */
  topPerimeter: number;
  left: number;
  top: number;
  width: number;
  height: number;
  radius: number;
  card: Rect;
  offsets: EdgeOffsets;
};

/** Fraction of each top corner arc included in the top patrol path (10–15%). */
export const TOP_TRACK_SHOULDER_FRAC = 0.12;

export type TrackPosition = {
  x: number;
  y: number;
  angle: number;
};

const TAU = Math.PI * 2;
const CARD_CLEARANCE_PAD = 8;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export function minCenterClearance(robot: { width: number; height: number }) {
  return Math.max(robot.width, robot.height) / 2 + CARD_CLEARANCE_PAD;
}

/** Horizontal viewport room only; vertical track uses baseOffset (page scrolls). */
export function computeEdgeOffsetsForViewport(
  cardViewport: { left: number; top: number; width: number; height: number },
  baseOffset: number,
  robotRadius: number,
  viewportMargin = 8,
  minOffset = 34,
): EdgeOffsets {
  const docW = document.documentElement.clientWidth;
  const roomLeft = cardViewport.left - viewportMargin - robotRadius;
  const roomRight =
    docW -
    viewportMargin -
    robotRadius -
    (cardViewport.left + cardViewport.width);
  return {
    left: clamp(roomLeft, minOffset, baseOffset),
    right: clamp(roomRight, minOffset, baseOffset),
    top: baseOffset,
    bottom: baseOffset,
  };
}

export function trackMinDistance(
  geom: TrackGeometry,
  robot: { width: number; height: number },
) {
  const sideRoom = Math.min(geom.offsets.left, geom.offsets.right);
  return Math.max(34, Math.min(minCenterClearance(robot), sideRoom));
}

export function clampCenterOutsideCard(
  center: { x: number; y: number },
  card: Rect,
  minDist: number,
): { x: number; y: number; adjusted: boolean } {
  const cl = card.left;
  const ct = card.top;
  const cr = card.left + card.width;
  const cb = card.top + card.height;

  const px = clamp(center.x, cl, cr);
  const py = clamp(center.y, ct, cb);
  let dx = center.x - px;
  let dy = center.y - py;
  const dist = Math.hypot(dx, dy);

  if (dist === 0) {
    const toLeft = center.x - cl;
    const toRight = cr - center.x;
    const toTop = center.y - ct;
    const toBottom = cb - center.y;
    const minEdge = Math.min(toLeft, toRight, toTop, toBottom);
    if (minEdge === toLeft) {
      return { x: cl - minDist, y: center.y, adjusted: true };
    }
    if (minEdge === toRight) {
      return { x: cr + minDist, y: center.y, adjusted: true };
    }
    if (minEdge === toTop) {
      return { x: center.x, y: ct - minDist, adjusted: true };
    }
    return { x: center.x, y: cb + minDist, adjusted: true };
  }

  if (dist >= minDist) {
    return { x: center.x, y: center.y, adjusted: false };
  }

  const scale = minDist / dist;
  return {
    x: px + dx * scale,
    y: py + dy * scale,
    adjusted: true,
  };
}

/**
 * If `center` lies inside the card rect expanded by `minClearance`, push it to the
 * nearest point outside that exclusion zone. Optionally clamp center X to the viewport.
 */
export function pushOutsideCard(
  center: { x: number; y: number },
  cardRect: Rect,
  minClearance: number,
  viewportX?: { min: number; max: number },
): { x: number; y: number } {
  const exL = cardRect.left - minClearance;
  const exT = cardRect.top - minClearance;
  const exR = cardRect.left + cardRect.width + minClearance;
  const exB = cardRect.top + cardRect.height + minClearance;

  let { x, y } = center;

  if (x >= exL && x <= exR && y >= exT && y <= exB) {
    const safe = clampCenterOutsideCard(center, cardRect, minClearance);
    x = safe.x;
    y = safe.y;
  }

  if (viewportX) {
    x = clamp(x, viewportX.min, viewportX.max);
    const safe = clampCenterOutsideCard({ x, y }, cardRect, minClearance);
    x = safe.x;
    y = safe.y;
  }

  return { x, y };
}

/** Center path hugs the card; offsets are outward from each card edge (px). */
export function buildCardTrackGeometry(
  cardSize: { width: number; height: number },
  offsets: EdgeOffsets,
  cornerRadius: number,
): TrackGeometry | null {
  if (cardSize.width < 8 || cardSize.height < 8) return null;

  const card: Rect = {
    left: 0,
    top: 0,
    width: cardSize.width,
    height: cardSize.height,
  };

  const left = -offsets.left;
  const top = -offsets.top;
  const width = cardSize.width + offsets.left + offsets.right;
  const height = cardSize.height + offsets.top + offsets.bottom;

  if (width < 48 || height < 48) return null;

  const radius = clamp(cornerRadius, 8, Math.min(width, height) / 2 - 1);
  const straightW = Math.max(0, width - 2 * radius);
  const straightH = Math.max(0, height - 2 * radius);
  const arcLen = (TAU / 4) * radius;
  const perimeter = 2 * straightW + 2 * straightH + 4 * arcLen;

  if (perimeter < 80) return null;

  const topPerimeter =
    TOP_TRACK_SHOULDER_FRAC * arcLen * 2 + straightW;

  return {
    perimeter,
    topPerimeter,
    left,
    top,
    width,
    height,
    radius,
    card,
    offsets,
  };
}

/** Position on the top track only (top straight + short shoulder arcs). */
export function positionAtTop(
  geom: TrackGeometry,
  s: number,
  lane: number,
): TrackPosition {
  const { left, top, width, height, radius } = geom;
  const right = left + width;
  const straightW = Math.max(0, width - 2 * radius);
  const arcLen = (TAU / 4) * radius;
  const arcPartial = TOP_TRACK_SHOULDER_FRAC * arcLen;
  const topPerimeter = geom.topPerimeter;

  let dist = mod(s, topPerimeter);
  let cx: number;
  let cy: number;
  let tangent: number;

  if (dist < arcPartial) {
    const d = (1 - TOP_TRACK_SHOULDER_FRAC) * arcLen + dist;
    const a = Math.PI + (d / arcLen) * (Math.PI / 2);
    cx = left + radius + Math.cos(a) * radius;
    cy = top + radius + Math.sin(a) * radius;
    tangent = ((a + Math.PI / 2) * 180) / Math.PI;
  } else if ((dist -= arcPartial) < straightW) {
    const t = straightW <= 0 ? 0 : dist / straightW;
    cx = left + radius + t * straightW;
    cy = top;
    tangent = 0;
  } else {
    dist -= straightW;
    const a = -Math.PI / 2 + (dist / arcLen) * (Math.PI / 2);
    cx = right - radius + Math.cos(a) * radius;
    cy = top + radius + Math.sin(a) * radius;
    tangent = ((a + Math.PI / 2) * 180) / Math.PI;
  }

  const rad = (tangent * Math.PI) / 180;
  const nx = Math.sin(rad);
  const ny = -Math.cos(rad);
  return {
    x: cx + nx * lane,
    y: cy + ny * lane,
    angle: tangent,
  };
}

/** Nearest `s` on the top track only. */
export function nearestTopTrackS(
  geom: TrackGeometry,
  cx: number,
  cy: number,
): number {
  const peri = geom.topPerimeter;
  const samples = Math.max(32, Math.ceil(peri / 8));
  const step = peri / samples;
  let bestS = 0;
  let bestD = Number.POSITIVE_INFINITY;
  for (let i = 0; i <= samples; i += 1) {
    const si = i * step;
    const p = positionAtTop(geom, si, 0);
    const d = (p.x - cx) ** 2 + (p.y - cy) ** 2;
    if (d < bestD) {
      bestD = d;
      bestS = si;
    }
  }
  return bestS;
}

/** `lane` wobble along outward normal, typically +-8px. */
export function positionAt(
  geom: TrackGeometry,
  s: number,
  lane: number,
): TrackPosition {
  const { perimeter, left, top, width, height, radius } = geom;
  const dist = mod(s, perimeter);
  const right = left + width;
  const bottom = top + height;
  const straightW = Math.max(0, width - 2 * radius);
  const straightH = Math.max(0, height - 2 * radius);
  const arcLen = (TAU / 4) * radius;

  let d = dist;
  let cx = left + radius;
  let cy = top;
  let tangent = 0;

  const segTop = straightW;
  const segArcTR = arcLen;
  const segRight = straightH;
  const segArcBR = arcLen;
  const segBottom = straightW;
  const segArcBL = arcLen;
  const segLeft = straightH;

  if (d < segTop) {
    const t = straightW <= 0 ? 0 : d / straightW;
    cx = left + radius + t * straightW;
    cy = top;
    tangent = 0;
  } else if ((d -= segTop) < segArcTR) {
    const a = -Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
    cx = right - radius + Math.cos(a) * radius;
    cy = top + radius + Math.sin(a) * radius;
    tangent = ((a + Math.PI / 2) * 180) / Math.PI;
  } else if ((d -= segArcTR) < segRight) {
    const t = straightH <= 0 ? 0 : d / straightH;
    cx = right;
    cy = top + radius + t * straightH;
    tangent = 90;
  } else if ((d -= segRight) < segArcBR) {
    const a = 0 + (d / arcLen) * (Math.PI / 2);
    cx = right - radius + Math.cos(a) * radius;
    cy = bottom - radius + Math.sin(a) * radius;
    tangent = ((a + Math.PI / 2) * 180) / Math.PI;
  } else if ((d -= segArcBR) < segBottom) {
    const t = straightW <= 0 ? 0 : d / straightW;
    cx = right - radius - t * straightW;
    cy = bottom;
    tangent = 180;
  } else if ((d -= segBottom) < segArcBL) {
    const a = Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
    cx = left + radius + Math.cos(a) * radius;
    cy = bottom - radius + Math.sin(a) * radius;
    tangent = ((a + Math.PI / 2) * 180) / Math.PI;
  } else if ((d -= segArcBL) < segLeft) {
    const t = straightH <= 0 ? 0 : d / straightH;
    cx = left;
    cy = bottom - radius - t * straightH;
    tangent = 270;
  } else {
    d -= segLeft;
    const a = Math.PI + (d / arcLen) * (Math.PI / 2);
    cx = left + radius + Math.cos(a) * radius;
    cy = top + radius + Math.sin(a) * radius;
    tangent = ((a + Math.PI / 2) * 180) / Math.PI;
  }

  const rad = (tangent * Math.PI) / 180;
  const nx = Math.sin(rad);
  const ny = -Math.cos(rad);
  return {
    x: cx + nx * lane,
    y: cy + ny * lane,
    angle: tangent,
  };
}

export function nearestTrackS(
  geom: TrackGeometry,
  cx: number,
  cy: number,
): number {
  const samples = 128;
  const step = geom.perimeter / samples;
  let bestS = 0;
  let bestD = Number.POSITIVE_INFINITY;
  for (let i = 0; i <= samples; i += 1) {
    const s = i * step;
    const p = positionAt(geom, s, 0);
    const d = (p.x - cx) ** 2 + (p.y - cy) ** 2;
    if (d < bestD) {
      bestD = d;
      bestS = s;
    }
  }
  return bestS;
}

export function centerToTopLeft(
  center: { x: number; y: number },
  robot: { width: number; height: number },
) {
  return {
    x: center.x - robot.width / 2,
    y: center.y - robot.height / 2,
  };
}