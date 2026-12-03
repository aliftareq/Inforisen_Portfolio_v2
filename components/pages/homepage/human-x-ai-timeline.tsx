import { humanXAiData } from "@/data/home/human-x-ai";

import "@/styles/human-x-ai-section.css";

const MINOR_XS = Array.from(
  { length: Math.floor((1315 - 5) / 5) + 1 },
  (_, i) => 5 + i * 5,
);

const MAJOR_XS = [265, 530, 795, 1050];

type HumanXAiTimelineProps = {
  className?: string;
};

function TimelineSvg({
  viewWidth,
  className,
}: {
  viewWidth: number;
  className?: string;
}) {
  const { stepLabel } = humanXAiData.timeline;
  const minorXs = MINOR_XS.filter((x) => x <= viewWidth - 5);

  return (
    <svg
      className={className}
      viewBox={`0 0 ${viewWidth} 238`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {minorXs.map((x) =>
        !MAJOR_XS.includes(x) ? (
          <line
            key={`m-${x}`}
            x1={x}
            y1={54}
            x2={x}
            y2={162}
            stroke="#e8eaed"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ) : null,
      )}
      {MAJOR_XS.filter((x) => x < viewWidth).map((x) => (
        <line
          key={`M-${x}`}
          x1={x}
          y1={36}
          x2={x}
          y2={180}
          stroke="#1687ff"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {viewWidth >= 265 && (
        <>
          <path
            d="M251.1 0 L278.9 0 L265 18 Z"
            fill="#1687ff"
          />
          <rect
            x={210}
            y={198}
            width={108}
            height={40}
            rx={12}
            fill="#e4f1ff"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
          <text
            x={264}
            y={223}
            textAnchor="middle"
            fill="#1687ff"
            fontSize={16}
            fontWeight={510}
            fontFamily="var(--font-sans), system-ui, sans-serif"
          >
            {stepLabel}
          </text>
        </>
      )}
    </svg>
  );
}

export function HumanXAiTimeline({ className }: HumanXAiTimelineProps) {
  return (
    <div
      className={["human-x-ai-timeline", className].filter(Boolean).join(" ")}
      aria-hidden
    >
      <TimelineSvg
        viewWidth={1320}
        className="human-x-ai-timeline__svg human-x-ai-timeline__svg--desktop"
      />
      <TimelineSvg
        viewWidth={600}
        className="human-x-ai-timeline__svg human-x-ai-timeline__svg--mobile"
      />
    </div>
  );
}