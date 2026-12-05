"use client";

import { useId, useMemo } from "react";

import type { AiAvatarLine } from "@/types/home/ai-avatar";
import {
  AI_AVATAR_HOLD_START,
  aiAvatarLineProgressForId,
  clamp01,
} from "@/lib/home/ai-avatar-scroll";
import type { AiAvatarTimelineGroup } from "@/types/home/ai-avatar";

type AiAvatarConnectorLinesProps = {
  lines: AiAvatarLine[];
  timeline: AiAvatarTimelineGroup[];
  progress: number;
  pulseActive: boolean;
};

function smoothstepTipDiamond(t: number) {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

function diamondPoints(cx: number, cy: number, size = 5.5) {
  return `${cx} ${cy - size} ${cx + size} ${cy} ${cx} ${cy + size} ${cx - size} ${cy}`;
}

export function AiAvatarConnectorLines({
  lines,
  timeline,
  progress,
  pulseActive,
}: AiAvatarConnectorLinesProps) {
  const rawId = useId().replace(/:/g, "");
  const prefix = `ai-avatar-${rawId}`;

  const lineState = useMemo(
    () =>
      lines.map((line) => {
        const draw = aiAvatarLineProgressForId(progress, line.id, timeline);
        const complete =
          progress >= AI_AVATAR_HOLD_START || draw >= 0.999;
        const dashOffset = 1 - draw;
        const tipDiamondOpacity =
          draw <= 0.88 ? 0 : smoothstepTipDiamond((draw - 0.88) / 0.12);
        const headDiamondOpacity = draw > 0.001 ? 1 : 0;
        return {
          line,
          draw,
          dashOffset,
          tipDiamondOpacity,
          headDiamondOpacity,
          complete,
        };
      }),
    [lines, progress, timeline],
  );

  return (
    <svg
      className="ai-avatar__lines-svg"
      viewBox="0 0 1920 1070"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {lines.map((line) => (
          <linearGradient
            key={`${prefix}-grad-${line.id}`}
            id={`${prefix}-grad-${line.id}`}
            gradientUnits="userSpaceOnUse"
            x1={line.headX}
            y1={line.headY}
            x2={line.tipX}
            y2={line.tipY}
          >
            <stop offset="0%" stopColor="#E6E6E6" stopOpacity={0.35} />
            <stop offset="88%" stopColor="#1486FF" stopOpacity={0.92} />
            <stop offset="100%" stopColor="#1486FF" />
          </linearGradient>
        ))}
      </defs>

      {lineState.map(
        ({
          line,
          dashOffset,
          tipDiamondOpacity,
          headDiamondOpacity,
          complete,
        }) => (
          <g key={line.id} data-line={line.id}>
            <polygon
              className="ai-avatar__diamond ai-avatar__diamond--head"
              points={diamondPoints(line.headX, line.headY, 4)}
              fill="#E6E6E6"
              fillOpacity={0.55}
              opacity={headDiamondOpacity}
            />
            <path
              className={`ai-avatar__line ${complete && pulseActive ? "ai-avatar__line--complete" : ""}`}
              d={line.d}
              pathLength={1}
              stroke={`url(#${prefix}-grad-${line.id})`}
              strokeDasharray={1}
              strokeDashoffset={dashOffset}
            />
            <polygon
              className="ai-avatar__diamond ai-avatar__diamond--tip"
              points={diamondPoints(line.tipX, line.tipY)}
              fill="#1486FF"
              opacity={tipDiamondOpacity}
            />
          </g>
        ),
      )}
    </svg>
  );
}