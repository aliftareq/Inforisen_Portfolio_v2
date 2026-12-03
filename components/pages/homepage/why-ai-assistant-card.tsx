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
          {features.map((feature, index) => {
            const isPrimary = feature.variant === "primary";
            const iconSrc = iconSrcMap[feature.icon];
            const rowIndex = index + 1;

            return (
              <div
                key={feature.id}
                className={cn(
                  "why-ai-assistant-card__row",
                  isPrimary
                    ? "why-ai-assistant-card__row--primary"
                    : "why-ai-assistant-card__row--secondary",
                  !isPrimary && `why-ai-assistant-card__row--at-${rowIndex}`,
                )}
              >
                {isPrimary ? (
                  <div className="why-ai-assistant-card__row-shadow" aria-hidden />
                ) : null}

                <div
                  className={cn(
                    "why-ai-assistant-card__icon-box",
                    isPrimary
                      ? "why-ai-assistant-card__icon-box--primary"
                      : "why-ai-assistant-card__icon-box--secondary",
                  )}
                >
                  <div
                    className={cn(
                      "why-ai-assistant-card__icon-glyph",
                      isPrimary
                        ? "why-ai-assistant-card__icon-glyph--primary"
                        : "why-ai-assistant-card__icon-glyph--secondary",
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
                    {!isPrimary ? (
                      <span
                        className="why-ai-assistant-card__icon-saturate"
                        aria-hidden
                      />
                    ) : null}
                  </div>
                </div>

                <div
                  className={cn(
                    "why-ai-assistant-card__row-body",
                    isPrimary
                      ? "why-ai-assistant-card__row-body--primary"
                      : "why-ai-assistant-card__row-body--secondary",
                  )}
                >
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
                    <div className="why-ai-assistant-card__skeletons">
                      {feature.skeletonWidths.map((w, skeletonIndex) => (
                        <span
                          key={skeletonIndex}
                          className="why-ai-assistant-card__skeleton"
                          style={{
                            width: `calc(${w} / 352 * 100cqw)`,
                          }}
                        />
                      ))}
                    </div>
                  ) : null}
                </div>

                <div
                  className={cn(
                    "why-ai-assistant-card__row-ring",
                    isPrimary
                      ? "why-ai-assistant-card__row-ring--primary"
                      : "why-ai-assistant-card__row-ring--secondary",
                  )}
                  aria-hidden
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}