"use client";

import Image from "next/image";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { AiAvatarConnectorLines } from "@/components/pages/homepage/ai-avatar-connector-lines";
import { aiAvatarData } from "@/data/home/ai-avatar";
import { aiAvatarLabelCanvasPosition } from "@/lib/home/ai-avatar-layout";
import {
  AI_AVATAR_HOLD_START,
  AI_AVATAR_PILL_BLUR_FROM,
  AI_AVATAR_PILL_FLOAT_PX,
  AI_AVATAR_PILL_SCALE_FROM,
  AI_AVATAR_PULSE_PERIOD_S,
  AI_AVATAR_TRACK_SVH,
  aiAvatarEmergence,
  AI_AVATAR_PILL_OPACITY_FROM,
  AI_AVATAR_PILL_SUBMERGE_Y,
  aiAvatarPillProgressForId,
} from "@/lib/home/ai-avatar-scroll";
import type { AiAvatarTimelineGroup } from "@/types/home/ai-avatar";
import type { AiAvatarLabel } from "@/types/home/ai-avatar";
import { cn } from "@/lib/utils";

const CANVAS_W = 1920;
const CANVAS_H = 1070;

type AiAvatarDesktopStageProps = {
  sectionRef: React.RefObject<HTMLElement | null>;
  staticFinal?: boolean;
};

function pillAnchorClass(anchor: AiAvatarLabel["anchor"]) {
  switch (anchor) {
    case "center-x-bottom":
      return "ai-avatar__pill--anchor-center-x-bottom";
    case "right-center-y":
      return "ai-avatar__pill--anchor-right-center-y";
    case "left-center-y":
      return "ai-avatar__pill--anchor-left-center-y";
  }
}

function pillBaseTransform(anchor: AiAvatarLabel["anchor"]) {
  switch (anchor) {
    case "center-x-bottom":
      return "translate(-50%, -100%)";
    case "right-center-y":
      return "translate(-100%, -50%)";
    case "left-center-y":
      return "translate(0, -50%)";
  }
}

export function AiAvatarDesktopStage({
  sectionRef,
  staticFinal = false,
}: AiAvatarDesktopStageProps) {
  const reduceMotion = useReducedMotion();
  const isStatic = Boolean(staticFinal || reduceMotion);
  const { labels, lines, timeline, assets } = aiAvatarData;
  const lineById = useMemo(
    () => new Map(lines.map((line) => [line.id, line])),
    [lines],
  );
  const avatarWrapRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Map<string, HTMLSpanElement>>(new Map());
  const [pulseActive, setPulseActive] = useState(false);
  const [docVisible, setDocVisible] = useState(true);
  const [lineProgress, setLineProgress] = useState(isStatic ? 1 : 0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const lineScrollSmooth = useSpring(scrollYProgress, {
    stiffness: 64,
    damping: 26,
    mass: 0.38,
    restDelta: 0.0008,
  });

  const applyProgress = useCallback(
    (progress: number, lineProgressValue = progress) => {
      setLineProgress(lineProgressValue);

      const emerge = aiAvatarEmergence(progress);
      const wrap = avatarWrapRef.current;
      if (wrap) {
        const yCqw = (emerge.y / CANVAS_W) * 100;
        wrap.style.opacity = String(emerge.opacity);
        wrap.style.transform = `translateY(${yCqw}cqw) scale(${emerge.scale})`;
      }

      labels.forEach((label) => {
        const el = pillRefs.current.get(label.id);
        if (!el) return;
        const pillT = aiAvatarPillProgressForId(
          lineProgressValue,
          label.lineId,
          timeline as AiAvatarTimelineGroup[],
        );
        const buried = 1 - pillT;
        const submarineY = buried * AI_AVATAR_PILL_SUBMERGE_Y;
        const driftX =
          buried * AI_AVATAR_PILL_FLOAT_PX * label.floatSign * 0.45;
        const driftY =
          label.floatAxis === "y"
            ? buried * AI_AVATAR_PILL_FLOAT_PX * label.floatSign * 0.35
            : 0;
        const scale =
          AI_AVATAR_PILL_SCALE_FROM + (1 - AI_AVATAR_PILL_SCALE_FROM) * pillT;
        const blur = buried * AI_AVATAR_PILL_BLUR_FROM;
        const opacity =
          AI_AVATAR_PILL_OPACITY_FROM +
          (1 - AI_AVATAR_PILL_OPACITY_FROM) * pillT;
        const baseTransform = pillBaseTransform(label.anchor);

        el.style.opacity = String(opacity);
        el.style.transform = `${baseTransform} translate(${driftX}px, ${submarineY + driftY}px) scale(${scale}) rotate(${label.rotateDeg}deg)`;
        el.style.filter = blur > 0.2 ? `blur(${blur}px)` : "none";
      });
    },
    [labels, timeline],
  );

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (isStatic) return;
    applyProgress(p, lineScrollSmooth.get());
  });

  useMotionValueEvent(lineScrollSmooth, "change", (lineP) => {
    if (isStatic) return;
    applyProgress(scrollYProgress.get(), lineP);
  });

  useEffect(() => {
    const p = isStatic ? 1 : scrollYProgress.get();
    applyProgress(p, p);
  }, [applyProgress, isStatic, scrollYProgress]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVis = () => setDocVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || isStatic) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPulseActive(entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [isStatic, sectionRef]);

  const showPulse =
    lineProgress >= AI_AVATAR_HOLD_START && pulseActive && docVisible;

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = assets.avatarDesktop;
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, [assets.avatarDesktop]);

  return (
    <div
      className={cn(
        "ai-avatar__stage",
        showPulse && "ai-avatar--pulse",
      )}
      style={
        {
          ["--ai-avatar-track-svh" as string]: AI_AVATAR_TRACK_SVH,
          ["--ai-avatar-pulse-period" as string]: `${AI_AVATAR_PULSE_PERIOD_S}s`,
        } as React.CSSProperties
      }
    >
      <div className="ai-avatar__canvas">
        <div className="ai-avatar__layer ai-avatar__lines" aria-hidden>
          <AiAvatarConnectorLines
            lines={lines}
            timeline={timeline}
            progress={lineProgress}
            pulseActive={showPulse}
          />
        </div>

        <div
          ref={avatarWrapRef}
          className="ai-avatar__avatar-wrap"
          style={
            isStatic
              ? { opacity: 1, transform: "translateY(0) scale(1)" }
              : undefined
          }
        >
          <div className="ai-avatar__avatar-mirror">
            <div className="ai-avatar__avatar-clip">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="ai-avatar__avatar-img"
                src={assets.avatarDesktop}
                alt=""
                width={1024}
                height={1536}
                decoding="async"
                draggable={false}
              />
              <div className="ai-avatar__avatar-fade" aria-hidden />
            </div>
          </div>
        </div>

        <div className="ai-avatar__fade ai-avatar__fade--a" aria-hidden>
          <div className="ai-avatar__fade-inset">
            <Image
              src={assets.glowEllipse}
              alt=""
              width={2120}
              height={533}
              sizes="100vw"
              className="size-full"
            />
          </div>
        </div>
        <div className="ai-avatar__fade ai-avatar__fade--b" aria-hidden>
          <div className="ai-avatar__fade-inset">
            <Image
              src={assets.glowEllipse}
              alt=""
              width={2120}
              height={533}
              sizes="100vw"
              className="size-full"
            />
          </div>
        </div>
        <div className="ai-avatar__fade ai-avatar__fade--c" aria-hidden>
          <div className="ai-avatar__fade-inset">
            <Image
              src={assets.glowEllipse}
              alt=""
              width={2120}
              height={533}
              sizes="100vw"
              className="size-full"
            />
          </div>
        </div>
        <div className="ai-avatar__bottom-veil" aria-hidden />

        <div className="ai-avatar__layer ai-avatar__pills">
          {labels.map((label) => {
            const line = lineById.get(label.lineId);
            const anchor = line
              ? aiAvatarLabelCanvasPosition(label, line)
              : { x: label.x, y: label.y };

            return (
            <span
              key={label.id}
              ref={(node) => {
                if (node) pillRefs.current.set(label.id, node);
                else pillRefs.current.delete(label.id);
              }}
              className={cn("ai-avatar__pill", pillAnchorClass(label.anchor))}
              style={{
                left: `${(anchor.x / CANVAS_W) * 100}%`,
                top: `${(anchor.y / CANVAS_H) * 100}%`,
                ...(isStatic
                  ? {
                      opacity: 1,
                      transform: `${pillBaseTransform(label.anchor)} rotate(${label.rotateDeg}deg)`,
                      filter: "none",
                    }
                  : { opacity: 0 }),
              }}
            >
              <span className="ai-avatar__pill-text">{label.text}</span>
            </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}