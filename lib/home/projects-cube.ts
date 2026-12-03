/** Pin timeline: heading rises → rests in place → cube rotates → hold → unpin */
/** Scroll after sticky locks before RECENT WORKS begins (keep near 0 — pin is already long). */
export const PROJECTS_HEADING_SLIDE_START = 0.01;
export const PROJECTS_HEADING_SLIDE_END = 0.64;
/**
 * Share of post-depth slide seg where Y reaches layout (lower = faster up).
 * Also drives when cube rotation may start (see below).
 */
export const PROJECTS_HEADING_SLIDE_Y_SPAN = 0.28;
/** Back→front completes (tiny + deep → full size at camera plane) */
export const PROJECTS_HEADING_DEPTH_AT = 0.46;
/** Minimal gap after RECENT WORKS Y settles — then cube spins */
export const PROJECTS_HEADING_SETTLE_AFTER_SLIDE = 0.01;

/** Pin progress when RECENT WORKS Y hits layout (slideY = 1). */
export function projectsHeadingYSettledPinProgress() {
  const yDoneSeg =
    PROJECTS_HEADING_DEPTH_AT +
    (1 - PROJECTS_HEADING_DEPTH_AT) * PROJECTS_HEADING_SLIDE_Y_SPAN;
  const seg = Math.min(1, yDoneSeg);
  return (
    PROJECTS_HEADING_SLIDE_START +
    seg * (PROJECTS_HEADING_SLIDE_END - PROJECTS_HEADING_SLIDE_START)
  );
}

export const PROJECTS_CUBE_ROTATE_START =
  projectsHeadingYSettledPinProgress() +
  PROJECTS_HEADING_SETTLE_AFTER_SLIDE;
/**
 * Pin progress after rotation is done (hold face 4). Rotation itself uses px budget below.
 */
export const PROJECTS_CUBE_ROTATE_END = 0.97;

/** ~one mouse wheel notch (deltaY) → one face / 90° (reference; runtime span fills pin) */
export const PROJECTS_CUBE_SCROLL_PX_PER_FACE = 115;
export const PROJECTS_CUBE_FACE_COUNT = 4;

/** Pin scroll after 270° before sticky releases (face 4 flat) */
export const PROJECTS_CUBE_POST_ROTATE_HOLD_RATIO = 0.07;

/** >1: less rotation degrees per scroll px (still reaches 270° at runway end) */
export const PROJECTS_CUBE_ROTATION_SCROLL_POWER = 1.55;

export function projectsCubeRotationScrollSpanPx() {
  return PROJECTS_CUBE_SCROLL_PX_PER_FACE * PROJECTS_CUBE_FACE_COUNT;
}

/** Pin runway: 1 viewport hold + per-face scroll (vh) before sticky exits */
export const PROJECTS_CUBE_SCROLL_VH_PER_FACE = 100;

/** Tailwind must see full class names at build time */
const PROJECTS_PIN_HEIGHT_BY_FACES: Record<number, string> = {
  4: "h-[980vh]",
  5: "h-[780vh]",
  6: "h-[860vh]",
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

/** <1: appear phase runs a bit faster once it starts */
export const PROJECTS_HEADING_APPEAR_ACCEL = 0.58;

/** Hold at full size (shorter) — then lift into layout slot */
export const PROJECTS_HEADING_DWELL_END = 0.84;
export const PROJECTS_HEADING_RISE_START = PROJECTS_HEADING_DWELL_END;
/** During dwell, ease upward so the pause isn’t stuck at the low appear position */
export const PROJECTS_HEADING_PRE_LIFT = 0.34;

/** Linear Y only — depth/scale still use eased `rise` below */
export function projectsHeadingSlideYProgress(seg: number) {
  if (seg <= PROJECTS_HEADING_DEPTH_AT) return 0;
  const riseWindow = Math.max(1e-6, 1 - PROJECTS_HEADING_DEPTH_AT);
  const yRun = riseWindow * PROJECTS_HEADING_SLIDE_Y_SPAN;
  const t = (seg - PROJECTS_HEADING_DEPTH_AT) / yRun;
  return Math.min(1, Math.max(0, t));
}

/** @deprecated Use PROJECTS_HEADING_DEPTH_AT */
export const PROJECTS_HEADING_VISIBILITY_AT = PROJECTS_HEADING_DEPTH_AT;

/**
 * Scroll-linked progress (appear + rise): linear mid-section, soft 0/1 shoulders.
 * One wheel notch ≈ one proportional step — no easing “dhap”.
 */
export function projectsHeadingScrollLinkedProgress(linear: number) {
  const t = Math.min(1, Math.max(0, linear));
  if (t <= 0.05) return easeProjectsCube(t / 0.05) * 0.05;
  if (t >= 0.97) return 0.97 + easeProjectsCube((t - 0.97) / 0.03) * 0.03;
  return t;
}

/** @deprecated Use projectsHeadingScrollLinkedProgress */
export const projectsHeadingAppearProgress = projectsHeadingScrollLinkedProgress;

/** Z at rest; negative = deeper in the scene behind the cube plane */
export function projectsHeadingDepthStartZ() {
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  return -Math.min(1200, Math.max(640, vh * 0.88));
}

/** Tiny in the back; reaches 1 at the camera plane */
export const PROJECTS_HEADING_SCALE_MIN = 0.09;

export function projectsHeadingDepthScale(
  towardCamera: number,
  rise: number,
) {
  const fromDepth =
    PROJECTS_HEADING_SCALE_MIN +
    (1 - PROJECTS_HEADING_SCALE_MIN) * towardCamera;
  if (rise <= 0) return fromDepth;
  return fromDepth + (1 - fromDepth) * rise;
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

  const depthRaw = Math.min(1, seg / PROJECTS_HEADING_DEPTH_AT);
  const towardCamera = projectsHeadingScrollLinkedProgress(
    Math.pow(depthRaw, PROJECTS_HEADING_APPEAR_ACCEL),
  );

  let rise = 0;
  if (seg > PROJECTS_HEADING_DEPTH_AT) {
    const dwellSpan = Math.max(
      1e-6,
      PROJECTS_HEADING_DWELL_END - PROJECTS_HEADING_DEPTH_AT,
    );
    if (seg <= PROJECTS_HEADING_DWELL_END) {
      const dwellT = (seg - PROJECTS_HEADING_DEPTH_AT) / dwellSpan;
      rise = easeProjectsCube(dwellT) * PROJECTS_HEADING_PRE_LIFT;
    } else {
      const riseWindow =
        (seg - PROJECTS_HEADING_DWELL_END) /
        Math.max(1e-6, 1 - PROJECTS_HEADING_DWELL_END);
      rise =
        PROJECTS_HEADING_PRE_LIFT +
        (1 - PROJECTS_HEADING_PRE_LIFT) *
          projectsHeadingScrollLinkedProgress(riseWindow);
    }
  }

  const z = zDeep * (1 - towardCamera);
  const depthScale = projectsHeadingDepthScale(towardCamera, rise);

  const appear = Math.min(1, Math.pow(towardCamera, 0.82));

  const slideY = projectsHeadingSlideYProgress(seg);

  return {
    y: slideFrom * (1 - slideY),
    z,
    opacity: appear,
    blurPx: (1 - towardCamera) * 4,
    scale: depthScale,
    brightness: Math.min(1, towardCamera * 1.06),
  };
}

/** @deprecated Use projectsHeadingMotion */
export function projectsHeadingSlideY(pinProgress: number) {
  return projectsHeadingMotion(pinProgress).y;
}

export function projectsCubeRotationProgress(pinProgress: number) {
  if (pinProgress < PROJECTS_CUBE_ROTATE_START) return 0;
  const raw = projectsPinSegmentProgress(
    pinProgress,
    PROJECTS_CUBE_ROTATE_START,
    PROJECTS_CUBE_ROTATE_END,
  );
  return projectsHeadingScrollLinkedProgress(raw);
}

/** Scroll offset within pinned section where cube rotation starts (px). */
export function projectsCubeRotationStartScroll(
  sectionStartScroll: number,
  pinRunwayPx: number,
) {
  return sectionStartScroll + PROJECTS_CUBE_ROTATE_START * pinRunwayPx;
}

export function projectsCubeRotationEndScroll(
  sectionEndScroll: number,
  pinRunwayPx: number,
) {
  const holdPx = pinRunwayPx * PROJECTS_CUBE_POST_ROTATE_HOLD_RATIO;
  return sectionEndScroll - holdPx;
}

/** 0–1 over full rotate runway — finishes at rotationEnd, then hold, then unpin */
export function projectsCubeRotationProgressFromScroll(
  scrollY: number,
  rotationStartScroll: number,
  rotationEndScroll: number,
) {
  const span = Math.max(1, rotationEndScroll - rotationStartScroll);
  if (scrollY < rotationStartScroll) return 0;
  const raw = gsapClamp01((scrollY - rotationStartScroll) / span);
  const slowed = Math.pow(raw, PROJECTS_CUBE_ROTATION_SCROLL_POWER);
  return projectsHeadingScrollLinkedProgress(slowed);
}

function gsapClamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

/** +1: bottom face rolls toward viewer (content moves up on scroll down). */
export const PROJECTS_CUBE_ROTATE_DIR = 1;

/** Quarter-based rotation — softer local easing, synced scroll feel */
export function projectsCubeRotateDegrees(progress: number) {
  const p = Math.min(1, Math.max(0, progress));
  const q = Math.min(3, Math.floor(p * 4));
  const local = p * 4 - q;
  const localEased = easeProjectsCube(local);
  const deg =
    PROJECTS_CUBE_ROTATE_DIR *
    90 *
    (q + localEased);
  const signed =
    PROJECTS_CUBE_ROTATE_DIR < 0
      ? Math.max(-PROJECTS_CUBE_ROTATE_MAX_DEG, deg)
      : Math.min(PROJECTS_CUBE_ROTATE_MAX_DEG, deg);
  return signed;
}