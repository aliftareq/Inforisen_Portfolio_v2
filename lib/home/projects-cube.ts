/** Pin timeline: heading rises → rests in place → cube rotates → hold → unpin */
/** No lead-in: motion starts the first scroll px after sticky locks */
export const PROJECTS_HEADING_SLIDE_START = 0;
export const PROJECTS_HEADING_SLIDE_END = 0.34;
/** Brief hold with heading settled before cube */
export const PROJECTS_HEADING_SETTLE_AFTER_SLIDE = 0.06;

export const PROJECTS_CUBE_ROTATE_START =
  PROJECTS_HEADING_SLIDE_END + PROJECTS_HEADING_SETTLE_AFTER_SLIDE;
export const PROJECTS_CUBE_ROTATE_END = 0.88;

/** Pin runway: 1 viewport hold + per-face scroll (vh) before sticky exits */
export const PROJECTS_CUBE_SCROLL_VH_PER_FACE = 100;

/** Tailwind must see full class names at build time */
const PROJECTS_PIN_HEIGHT_BY_FACES: Record<number, string> = {
  4: "h-[500vh]",
  5: "h-[600vh]",
  6: "h-[700vh]",
};

export function projectsPinHeightClass(faceCount: number) {
  return (
    PROJECTS_PIN_HEIGHT_BY_FACES[faceCount] ??
    PROJECTS_PIN_HEIGHT_BY_FACES[5]
  );
}

/** Four faces → stop at 270° (image 4 flat), not a full 360° back to image 1. */
export const PROJECTS_CUBE_ROTATE_MAX_DEG = 270;

export function easeProjectsCube(linear: number) {
  const t = Math.min(1, Math.max(0, linear));
  return t * t * (3 - 2 * t);
}

export function projectsPinSegmentProgress(
  pinProgress: number,
  start: number,
  end: number,
) {
  if (pinProgress <= start) return 0;
  if (pinProgress >= end) return 1;
  return (pinProgress - start) / (end - start);
}

/** Modest offset — slide starts near layout, not from far below */
export function projectsHeadingSlideOffsetPx() {
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  return Math.min(260, Math.max(104, vh * 0.28));
}

/** @deprecated Use projectsHeadingSlideOffsetPx */
export function projectsHeadingTravelPx() {
  return projectsHeadingSlideOffsetPx();
}

/**
 * Visibility catches up by this share of the heading segment (~58% of pin 0–34%).
 * Lift runs the full segment so dark→light and upward slide are one continuous scroll.
 */
export const PROJECTS_HEADING_VISIBILITY_AT = 0.58;

/** Y lags scroll — reveal stays as-is; lift eases in slowly then lands soft */
export const PROJECTS_HEADING_RISE_POWER = 1.78;

export function easeProjectsHeadingRise(seg: number) {
  const t = Math.min(1, Math.max(0, seg));
  const delayed = Math.pow(t, PROJECTS_HEADING_RISE_POWER);
  return easeProjectsCube(easeProjectsCube(delayed));
}

/** Z at rest; negative = deeper in the scene behind the cube plane */
export function projectsHeadingDepthStartZ() {
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  return -Math.min(480, Math.max(240, vh * 0.42));
}

/** Tiny in the back; reaches 1 as text reaches the camera plane */
export const PROJECTS_HEADING_SCALE_MIN = 0.22;

export function projectsHeadingDepthScale(
  towardCamera: number,
  rise: number,
) {
  const forward = easeProjectsCube(towardCamera);
  const finish = 0.82 + 0.18 * rise;
  const grow = Math.min(1, forward * finish);
  return (
    PROJECTS_HEADING_SCALE_MIN +
    (1 - PROJECTS_HEADING_SCALE_MIN) * easeProjectsCube(grow)
  );
}

export type ProjectsHeadingMotion = {
  y: number;
  z: number;
  opacity: number;
  blurPx: number;
  scale: number;
  brightness: number;
};

export function projectsHeadingMotion(
  pinProgress: number,
): ProjectsHeadingMotion {
  const rest: ProjectsHeadingMotion = {
    y: 0,
    z: 0,
    opacity: 1,
    blurPx: 0,
    scale: 1,
    brightness: 1,
  };

  if (pinProgress >= PROJECTS_HEADING_SLIDE_END) return rest;

  const slideFrom = projectsHeadingSlideOffsetPx();

  const seg = projectsPinSegmentProgress(
    pinProgress,
    PROJECTS_HEADING_SLIDE_START,
    PROJECTS_HEADING_SLIDE_END,
  );

  const zDeep = projectsHeadingDepthStartZ();

  if (seg <= 0) {
    return {
      y: slideFrom,
      z: zDeep,
      opacity: 0,
      blurPx: 6,
      scale: PROJECTS_HEADING_SCALE_MIN,
      brightness: 0,
    };
  }

  const rise = easeProjectsHeadingRise(seg);
  const visible = easeProjectsCube(
    Math.min(1, seg / PROJECTS_HEADING_VISIBILITY_AT),
  );
  const towardCamera = visible;
  const z = zDeep * (1 - towardCamera);
  const depthScale = projectsHeadingDepthScale(towardCamera, rise);

  return {
    y: slideFrom * (1 - rise),
    z,
    opacity: visible,
    blurPx: (1 - visible) * 5,
    scale: depthScale,
    brightness: visible,
  };
}

/** @deprecated Use projectsHeadingMotion */
export function projectsHeadingSlideY(pinProgress: number) {
  return projectsHeadingMotion(pinProgress).y;
}

export function projectsCubeRotationProgress(pinProgress: number) {
  if (pinProgress < PROJECTS_CUBE_ROTATE_START) return 0;
  return projectsPinSegmentProgress(
    pinProgress,
    PROJECTS_CUBE_ROTATE_START,
    PROJECTS_CUBE_ROTATE_END,
  );
}

/** +1: bottom face rolls toward viewer (content moves up on scroll down). */
export const PROJECTS_CUBE_ROTATE_DIR = 1;

/** Quarter-based rotation with smoothstep per 90° segment (dwell / snap feel). */
export function projectsCubeRotateDegrees(progress: number) {
  const p = Math.min(1, Math.max(0, progress));
  const q = Math.min(3, Math.floor(p * 4));
  const local = p * 4 - q;
  const deg =
    PROJECTS_CUBE_ROTATE_DIR *
    90 *
    (q + easeProjectsCube(local));
  const signed =
    PROJECTS_CUBE_ROTATE_DIR < 0
      ? Math.max(-PROJECTS_CUBE_ROTATE_MAX_DEG, deg)
      : Math.min(PROJECTS_CUBE_ROTATE_MAX_DEG, deg);
  return signed;
}