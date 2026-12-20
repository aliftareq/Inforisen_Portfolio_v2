"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import {
  AI_ASSISTANT_LIST_SLOT_TOPS_CQW,
  AI_ASSISTANT_LIST_TIMING,
  aiAssistantCardData,
} from "@/data/home/ai-assistant-card";
import { cn } from "@/lib/utils";

import "@/styles/why-ai-assistant-card.css";

type WhyChooseAiAssistantCardProps = {
  className?: string;
};

const iconSrcMap = {
  nginx: aiAssistantCardData.assets.iconNginx,
  openlitespeed: aiAssistantCardData.assets.iconOpenLiteSpeed,
  docker: aiAssistantCardData.assets.iconDocker,
  ubuntu: aiAssistantCardData.assets.iconUbuntu,
  agentic: aiAssistantCardData.assets.iconAgentic,
} as const;

type AiFeatureRowProps = {
  feature: (typeof aiAssistantCardData.features)[number];
  featureIndex: number;
  isActive: boolean;
};

function AiFeatureRow({ feature, featureIndex, isActive }: AiFeatureRowProps) {
  const iconSrc = iconSrcMap[feature.icon];
  const top = AI_ASSISTANT_LIST_SLOT_TOPS_CQW[featureIndex];

  return (
    <div
      className={cn(
        "why-ai-assistant-card__row",
        isActive && "why-ai-assistant-card__row--active",
      )}
      style={{ top: `${top}cqw` }}
    >
      <div className="why-ai-assistant-card__icon-box">
        <div
          className={cn(
            "why-ai-assistant-card__icon-glyph",
            feature.icon === "openlitespeed" &&
              "why-ai-assistant-card__icon-glyph--openlitespeed",
          )}
        >
          <Image
            src={iconSrc}
            alt=""
            width={feature.icon === "nginx" ? 16 : 18}
            height={18}
            className="why-ai-assistant-card__icon-img"
          />
          <span className="why-ai-assistant-card__icon-saturate" aria-hidden />
        </div>
      </div>

      <div className="why-ai-assistant-card__row-body">
        <span className="why-ai-assistant-card__row-title">{feature.title}</span>
        <span className="why-ai-assistant-card__row-subtitle">
          {feature.subtitle}
        </span>
        <div className="why-ai-assistant-card__skeletons">
          {feature.skeletonWidths.map((w, skeletonIndex) => (
            <span
              key={skeletonIndex}
              className="why-ai-assistant-card__skeleton"
              style={{ width: `${(w / 352) * 100}cqw` }}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

export function WhyChooseAiAssistantCard({
  className,
}: WhyChooseAiAssistantCardProps) {
  const reduceMotion = useReducedMotion();
  const { assets, features } = aiAssistantCardData;

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  const cardRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | undefined>(undefined);

  const robotSrc =
    reduceMotion || !inView ? assets.robotStill : assets.robotGif;
  const paused = hoverPaused || !inView || !tabVisible;
  const staticList = Boolean(reduceMotion);
  const highlightTop = AI_ASSISTANT_LIST_SLOT_TOPS_CQW[activeIndex];

  useEffect(() => {
    if (staticList || paused) {
      window.clearTimeout(timeoutRef.current);
      return;
    }

    timeoutRef.current = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % features.length);
    }, AI_ASSISTANT_LIST_TIMING.cycleMs);

    return () => window.clearTimeout(timeoutRef.current);
  }, [activeIndex, features.length, paused, staticList]);

  useEffect(() => {
    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "relative min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl bg-white sm:max-w-[352px]",
        className,
      )}
    >
      <div
        ref={cardRef}
        className={cn(
          "why-ai-assistant-card size-full",
          staticList && "why-ai-assistant-card--static-list",
        )}
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
      >
        <div className="why-ai-assistant-card__title">
          <Image
            src={assets.star}
            alt=""
            width={17}
            height={17}
            className="why-ai-assistant-card__title-icon"
          />
          <p className="why-ai-assistant-card__title-text">
            <span>How our </span>
            <span className="text-[#1687ff]">AI assistant</span>
            <span> helps users...</span>
          </p>
        </div>

        <div className="why-ai-assistant-card__robot">
          <Image
            src={robotSrc}
            alt="AI assistant robot talking on the phone"
            width={420}
            height={688}
            unoptimized
            className="why-ai-assistant-card__robot-img"
          />
        </div>

        <div className="why-ai-assistant-card__rows">
          <div
            className="why-ai-assistant-card__list-highlight"
            style={{ top: `${highlightTop}cqw` }}
            aria-hidden
          />

          {features.map((feature, featureIndex) => (
            <AiFeatureRow
              key={feature.id}
              feature={feature}
              featureIndex={featureIndex}
              isActive={featureIndex === activeIndex}
            />
          ))}
        </div>
      </div>
    </div>
  );
}