import type { AiAvatarLineId, AiAvatarTimelineGroup } from "@/types/home/ai-avatar";

export const AI_AVATAR_TRACK_SVH = 660;

export const AI_AVATAR_EMERGE_START = 0;
export const AI_AVATAR_EMERGE_END = 0.27;

/** All connector lines finished */
export const AI_AVATAR_LINES_COMPLETE = 0.94;

/** Per group: line draw uses first share; pills only after line draw reaches 1 */
export const AI_AVATAR_GROUP_LINE_SHARE = 0.76;

export const AI_AVATAR_HOLD_START = AI_AVATAR_LINES_COMPLETE;
export const AI_AVATAR_HOLD_END = 1;

/** @deprecated Use AI_AVATAR_GROUP_LINE_SHARE */
export const AI_AVATAR_LINE_DRAW_PHASE = AI_AVATAR_GROUP_LINE_SHARE;

export const AI_AVATAR_EMERGE_Y_PX = 560;
export const AI_AVATAR_EMERGE_SCALE_FROM = 0.96;
export const AI_AVATAR_EMERGE_OPACITY_FROM = 0.1;

export const AI_AVATAR_PILL_SUBMERGE_Y = 60;
export const AI_AVATAR_PILL_FLOAT_PX = 16;
export const AI_AVATAR_PILL_BLUR_FROM = 12;
export const AI_AVATAR_PILL_SCALE_FROM = 0.86;
export const AI_AVATAR_PILL_OPACITY_FROM = 0.08;

export const AI_AVATAR_PULSE_PERIOD_S = 3;

export function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function segmentProgress(progress: number, start: number, end: number) {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  return (progress - start) / (end - start);
}

export function easeOutCubic(t: number) {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

/** Symmetric ease — scroll-scrubbed strokes feel less “tup” than ease-out */
export function smoothstep01(t: number) {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

export function aiAvatarEmergence(progress: number) {
  const t = segmentProgress(
    progress,
    AI_AVATAR_EMERGE_START,
    AI_AVATAR_EMERGE_END,
  );
  const eased = easeOutCubic(t);
  return {
    t: eased,
    y: AI_AVATAR_EMERGE_Y_PX * (1 - eased),
    opacity: AI_AVATAR_EMERGE_OPACITY_FROM + (1 - AI_AVATAR_EMERGE_OPACITY_FROM) * eased,
    scale: AI_AVATAR_EMERGE_SCALE_FROM + (1 - AI_AVATAR_EMERGE_SCALE_FROM) * eased,
  };
}

export function findTimelineGroup(
  timeline: AiAvatarTimelineGroup[],
  groupId: 1 | 2 | 3 | 4,
) {
  return timeline.find((g) => g.id === groupId)!;
}

export function aiAvatarGroupLocalProgress(
  progress: number,
  group: AiAvatarTimelineGroup,
) {
  return segmentProgress(progress, group.start, group.end);
}

export function aiAvatarLineDrawProgress(local: number) {
  const raw = clamp01(local / AI_AVATAR_GROUP_LINE_SHARE);
  return smoothstep01(raw);
}

/** Pill rise only after this group’s line draw has finished (same progress as lines). */
export function aiAvatarPillProgressForId(
  progress: number,
  lineId: AiAvatarLineId,
  timeline: AiAvatarTimelineGroup[],
): number {
  if (progress >= AI_AVATAR_HOLD_START) return 1;
  const group = timeline.find((g) => g.lineIds.includes(lineId));
  if (!group) return 0;
  const local = aiAvatarGroupLocalProgress(progress, group);
  const lineDraw = aiAvatarLineDrawProgress(local);
  if (lineDraw < 0.999) return 0;

  if (local <= AI_AVATAR_GROUP_LINE_SHARE) return 0;
  const pillSpan = Math.max(1e-6, 1 - AI_AVATAR_GROUP_LINE_SHARE);
  const raw = clamp01((local - AI_AVATAR_GROUP_LINE_SHARE) / pillSpan);
  return smoothstep01(raw);
}

/** @deprecated Pills rise per line group, not all at once */
export function aiAvatarUnifiedPillsProgress(progress: number) {
  return progress >= AI_AVATAR_HOLD_START ? 1 : 0;
}

export function aiAvatarLineProgressForId(
  progress: number,
  lineId: AiAvatarLineId,
  timeline: AiAvatarTimelineGroup[],
): number {
  const group = timeline.find((g) => g.lineIds.includes(lineId));
  if (!group) return progress >= AI_AVATAR_HOLD_START ? 1 : 0;
  const local = aiAvatarGroupLocalProgress(progress, group);
  if (progress >= AI_AVATAR_HOLD_START) return 1;
  return aiAvatarLineDrawProgress(local);
}

export function aiAvatarSparkDashoffset(draw: number) {
  const front = clamp01(draw);
  return Math.max(0, 1 - front - 0.12);
}

export function aiAvatarShowPulse(progress: number, visible: boolean) {
  return visible && progress >= AI_AVATAR_HOLD_START;
}