"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";

import { aiAssistantCardData } from "@/data/home/ai-assistant-card";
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

export function WhyChooseAiAssistantCard({
  className,
}: WhyChooseAiAssistantCardProps) {
  const reduceMotion = useReducedMotion();
  const { assets, features } = aiAssistantCardData;
  const robotSrc = reduceMotion ? assets.robotStill : assets.robotGif;

  return (
    <div
      className={cn(
        "relative min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl bg-white sm:max-w-[352px]",
        className,
      )}
    >
      <div className="why-ai-assistant-card size-full">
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
          {features.map((feature) => {
            const isPrimary = feature.variant === "primary";
            const iconSrc = iconSrcMap[feature.icon];

            return (
              <div
                key={feature.id}
                className={cn(
                  "why-ai-assistant-card__row",
                  isPrimary
                    ? "why-ai-assistant-card__row--primary"
                    : "why-ai-assistant-card__row--secondary",
                )}
              >
                <div
                  className={cn(
                    "why-ai-assistant-card__icon-box",
                    isPrimary
                      ? "why-ai-assistant-card__icon-box--primary"
                      : "why-ai-assistant-card__icon-box--secondary",
                  )}
                >
                  <Image
                    src={iconSrc}
                    alt=""
                    width={18}
                    height={18}
                    className={cn(
                      "why-ai-assistant-card__icon",
                      !isPrimary && "why-ai-assistant-card__icon--muted",
                    )}
                  />
                </div>
                <div className="why-ai-assistant-card__row-body">
                  <span
                    className={cn(
                      "why-ai-assistant-card__row-title",
                      isPrimary
                        ? "why-ai-assistant-card__row-title--primary"
                        : "why-ai-assistant-card__row-title--secondary",
                    )}
                  >
                    {feature.title}
                  </span>
                  {isPrimary && "subtitle" in feature && feature.subtitle ? (
                    <span className="why-ai-assistant-card__row-subtitle">
                      {feature.subtitle}
                    </span>
                  ) : null}
                  {!isPrimary && feature.skeletonWidths ? (
                    feature.skeletonWidths.map((w, index) => (
                      <span
                        key={index}
                        className="why-ai-assistant-card__skeleton"
                        style={{
                          width: `calc(${w} / 245 * 100%)`,
                        }}
                      />
                    ))
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}