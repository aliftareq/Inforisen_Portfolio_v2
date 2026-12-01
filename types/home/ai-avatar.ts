export type AiAvatarLabel = {
  id: string;
  text: string;
  /** Position as % of 1920×1070 composition (Figma group 33179) */
  leftPercent: number;
  topPercent: number;
  rotateDeg?: number;
};

export type AiAvatarData = {
  labels: AiAvatarLabel[];
  assets: {
    composition: string;
    avatar: string;
    glowEllipse: string;
  };
};