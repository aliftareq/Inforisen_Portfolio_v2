/** Scroll segment (pinned section progress) when cube rotation runs */
export const PROJECTS_CUBE_ROTATE_START = 0.1;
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