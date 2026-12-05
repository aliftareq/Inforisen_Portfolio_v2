import type { AiAvatarLineId, AiAvatarTimelineGroup } from "@/types/home/ai-avatar";

export const AI_AVATAR_TRACK_SVH = 520;

export const AI_AVATAR_EMERGE_START = 0;
export const AI_AVATAR_EMERGE_END = 0.36;

/** All connector lines finished */
export const AI_AVATAR_LINES_COMPLETE = 0.88;

/** Together — pills rise from the white fade like a submarine */
export const AI_AVATAR_PILLS_RISE_START = AI_AVATAR_LINES_COMPLETE;
/** Pills lock in before the sticky runway ends */
export const AI_AVATAR_PILLS_RISE_END = 0.93;

export const AI_AVATAR_HOLD_START = 0.93;
export const AI_AVATAR_HOLD_END = 1;

/** Higher = lines use more of each group window (slower draw) */
export const AI_AVATAR_LINE_DRAW_PHASE = 0.94;

export const AI_AVATAR_EMERGE_Y_PX = 560;
export const AI_AVATAR_EMERGE_SCALE_FROM = 0.96;
export const AI_AVATAR_EMERGE_OPACITY_FROM = 0.1;

export const AI_AVATAR_PILL_SUBMERGE_Y = 52;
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
  const raw = clamp01(local / AI_AVATAR_LINE_DRAW_PHASE);
  return easeOutCubic(raw);
}

/** Shared pill rise after every line has reached its tip */
export function aiAvatarUnifiedPillsProgress(progress: number) {
  if (progress < AI_AVATAR_PILLS_RISE_START) return 0;
  if (progress >= AI_AVATAR_HOLD_START) return 1;
  const t = segmentProgress(
    progress,
    AI_AVATAR_PILLS_RISE_START,
    AI_AVATAR_PILLS_RISE_END,
  );
  return easeOutCubic(t);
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

/** @deprecated Per-group pills; use aiAvatarUnifiedPillsProgress */
export function aiAvatarPillProgressForId(
  progress: number,
  _lineId: AiAvatarLineId,
  _timeline: AiAvatarTimelineGroup[],
): number {
  return aiAvatarUnifiedPillsProgress(progress);
}

export function aiAvatarSparkDashoffset(draw: number) {
  const front = clamp01(draw);
  return Math.max(0, 1 - front - 0.12);
}

export function aiAvatarShowPulse(progress: number, visible: boolean) {
  return visible && progress >= AI_AVATAR_HOLD_START;
}