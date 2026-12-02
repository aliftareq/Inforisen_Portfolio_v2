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

export function easeProjectsCube(linear: number) {
  const t = Math.min(1, Math.max(0, linear));
  return t * t * (3 - 2 * t);
}