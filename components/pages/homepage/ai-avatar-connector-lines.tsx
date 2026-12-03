"use client";

import { useId, useMemo } from "react";

import type { AiAvatarLine } from "@/types/home/ai-avatar";
import {
  AI_AVATAR_HOLD_START,
  aiAvatarLineProgressForId,
  aiAvatarSparkDashoffset,
  clamp01,
} from "@/lib/home/ai-avatar-scroll";
import type { AiAvatarTimelineGroup } from "@/types/home/ai-avatar";

type AiAvatarConnectorLinesProps = {
  lines: AiAvatarLine[];
  timeline: AiAvatarTimelineGroup[];
  progress: number;
  pulseActive: boolean;
};

function diamondPoints(cx: number, cy: number, size = 5) {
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
        const sparkOffset = aiAvatarSparkDashoffset(draw);
        const diamondScale = complete ? 1 : clamp01((draw - 0.92) / 0.08);
        return { line, draw, dashOffset, sparkOffset, diamondScale, complete };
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
            <stop offset="100%" stopColor="#1486FF" />
          </linearGradient>
        ))}
      </defs>

      {lineState.map(({ line, dashOffset, sparkOffset, diamondScale, complete }) => (
        <g key={line.id} data-line={line.id}>
          <path
            className={`ai-avatar__line ${complete && pulseActive ? "ai-avatar__line--complete" : ""}`}
            d={line.d}
            pathLength={1}
            stroke={`url(#${prefix}-grad-${line.id})`}
            strokeDasharray={1}
            strokeDashoffset={dashOffset}
          />
          {dashOffset < 1 && (
            <path
              className="ai-avatar__line-spark"
              d={line.d}
              pathLength={1}
              strokeDasharray="0.12 1"
              strokeDashoffset={sparkOffset}
            />
          )}
          <polygon
            className="ai-avatar__diamond"
            points={diamondPoints(line.tipX, line.tipY)}
            fill="#1486FF"
            opacity={diamondScale}
            transform={`translate(${line.tipX} ${line.tipY}) scale(${0.35 + diamondScale * 0.65}) translate(${-line.tipX} ${-line.tipY})`}
          />
        </g>
      ))}
    </svg>
  );
}