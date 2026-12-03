export type AiAvatarLabelAnchor =
  | "center-x-bottom"
  | "right-center-y"
  | "left-center-y";

export type AiAvatarLabel = {
  id: string;
  text: string;
  /** Canvas x (0–1920) */
  x: number;
  /** Canvas y (0–1070, Figma minus 100) */
  y: number;
  rotateDeg: number;
  anchor: AiAvatarLabelAnchor;
  /** Line id this pill attaches to */
  lineId: AiAvatarLineId;
  /** Scroll group 1–4 */
  group: 1 | 2 | 3 | 4;
  /** Pill reveal direction: away from avatar center */
  floatAxis: "x" | "y";
  floatSign: 1 | -1;
};

export type AiAvatarLineId =
  | "chatbot"
  | "assistant"
  | "voice-top"
  | "integration"
  | "automation"
  | "voice-low"
  | "support";

export type AiAvatarLine = {
  id: AiAvatarLineId;
  d: string;
  group: 1 | 2 | 3 | 4;
  tipX: number;
  tipY: number;
  headX: number;
  headY: number;
};

export type AiAvatarTimelineGroup = {
  id: 1 | 2 | 3 | 4;
  start: number;
  end: number;
  lineIds: AiAvatarLineId[];
};

export type AiAvatarData = {
  labels: AiAvatarLabel[];
  lines: AiAvatarLine[];
  timeline: AiAvatarTimelineGroup[];
  assets: {
    composition: string;
    avatar: string;
    avatarDesktop: string;
    glowEllipse: string;
  };
};