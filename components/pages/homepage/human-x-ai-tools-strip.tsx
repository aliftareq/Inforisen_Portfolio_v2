"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { humanXAiData } from "@/data/home/human-x-ai";
import { cn } from "@/lib/utils";

import "@/styles/human-x-ai-section.css";

const LANE_TILE_COUNT = 10;
const BIRTH_LEFT = 370;
const BIRTH_RIGHT = 478;

type HumanXAiToolsStripProps = {
  className?: string;
};

function ToolGlyph({ iconSrc }: { iconSrc: string }) {
  return (
    <Image
      src={iconSrc}
      alt=""
      width={114}
      height={114}
      loading="eager"
      unoptimized
      className="human-x-ai-tools-strip__tile-icon"
      aria-hidden
    />
  );
}

export function HumanXAiToolsStrip({ className }: HumanXAiToolsStripProps) {
  const reduceMotion = useReducedMotion();
  const staticMode = Boolean(reduceMotion);
  const { strip, assets } = humanXAiData;

  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  const paused = staticMode || !inView || !tabVisible;
  const allToolNames = [...strip.leftLane, ...strip.rightLane].map((t) => t.name);

  useEffect(() => {
    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const ratio = entry.intersectionRatio;
        setInView((prev) => {
          if (ratio >= 0.08) return true;
          if (ratio < 0.02) return false;
          return prev;
        });
      },
      { threshold: [0, 0.02, 0.08, 0.12, 0.2] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const renderLane = (
    lane: typeof strip.leftLane,
    side: "left" | "right",
    staticXs: number[],
    staticOpacities: number[],
  ) => {
    if (staticMode) {
      return lane.map((tool, index) => (
        <div
          key={tool.id}
          className="human-x-ai-tools-strip__tile human-x-ai-tools-strip__tile--static"
          style={
            {
              "--static-x": staticXs[index],
              "--static-opacity": staticOpacities[index],
            } as CSSProperties
          }
          aria-hidden
        >
          <div className="human-x-ai-tools-strip__tile-inner">
            <ToolGlyph iconSrc={tool.iconSrc} />
          </div>
        </div>
      ));
    }

    return Array.from({ length: LANE_TILE_COUNT }, (_, i) => {
      const tool = lane[i % lane.length];
      return (
        <div
          key={`${tool.id}-${i}`}
          className="human-x-ai-tools-strip__tile human-x-ai-tools-strip__tile--animated"
          style={
            {
              "--i": i,
              left: `calc(${side === "left" ? BIRTH_LEFT : BIRTH_RIGHT} / var(--hxa-base) * 100cqw)`,
            } as CSSProperties
          }
          aria-hidden
        >
          <div className="human-x-ai-tools-strip__tile-inner">
            <ToolGlyph iconSrc={tool.iconSrc} />
          </div>
        </div>
      );
    });
  };

  return (
    <div
      ref={rootRef}
      className={cn(
        "human-x-ai-tools-strip",
        staticMode && "human-x-ai-tools-strip--static",
        paused && !staticMode && "human-x-ai-tools-strip--paused",
        className,
      )}
    >
      <ul className="human-x-ai-tools-strip__sr-list">
        {allToolNames.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <div
        className="human-x-ai-tools-strip__lane human-x-ai-tools-strip__lane--left"
        aria-hidden
      >
        {renderLane(
          strip.leftLane,
          "left",
          strip.staticLeftX,
          strip.staticLeftOpacity,
        )}
      </div>

      <div
        className="human-x-ai-tools-strip__lane human-x-ai-tools-strip__lane--right"
        aria-hidden
      >
        {renderLane(
          strip.rightLane,
          "right",
          strip.staticRightX,
          strip.staticRightOpacity,
        )}
      </div>

      <div className="human-x-ai-tools-strip__hub" aria-hidden>
        <div className="human-x-ai-tools-strip__hub-backdrop" />
        <div className="human-x-ai-tools-strip__glow" />
        <div className="human-x-ai-tools-strip__rays">
          <svg viewBox="0 0 140 140" fill="none" aria-hidden>
            <circle
              cx="70"
              cy="70"
              r="68.35"
              stroke="#dfe0e4"
              strokeWidth="17.3"
              strokeDasharray="1 3.3"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <div className="human-x-ai-tools-strip__disc-wrap">
          <div className="human-x-ai-tools-strip__disc-bleed">
            <Image
              src={assets.hubDisc}
              alt=""
              width={362}
              height={362}
              loading="eager"
              className="human-x-ai-tools-strip__disc-img"
              aria-hidden
            />
          </div>
        </div>
        <Image
          src={assets.hubMark}
          alt=""
          width={136}
          height={126}
          loading="eager"
          unoptimized
          className="human-x-ai-tools-strip__hub-mark"
          aria-hidden
        />
      </div>
    </div>
  );
}