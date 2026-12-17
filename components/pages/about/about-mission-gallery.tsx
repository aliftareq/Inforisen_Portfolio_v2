"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";

import { Marquee } from "@/components/ui/marquee";
import type { AboutPageData } from "@/types/about/page";
import { cn } from "@/lib/utils";

import "@/styles/about-mission.css";

type AboutMissionGalleryProps = {
  gallery: AboutPageData["mission"]["gallery"];
};

type TileVariant = "tall" | "short";
type MarqueeAxis = "vertical" | "horizontal";

const LEFT_PATTERN: TileVariant[] = [
  "tall",
  "short",
  "tall",
  "short",
  "tall",
];

const RIGHT_PATTERN: TileVariant[] = [
  "short",
  "tall",
  "short",
  "tall",
  "short",
  "tall",
];

function MissionTile({
  variant,
  gallery,
  axis,
}: {
  variant: TileVariant;
  gallery: AboutMissionGalleryProps["gallery"];
  axis: MarqueeAxis;
}) {
  const tall = variant === "tall";
  const horizontal = axis === "horizontal";

  const imageFit = horizontal ? "object-contain object-center" : "object-cover";

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-2xl bg-[rgba(49,49,49,0.66)]",
        horizontal
          ? tall
            ? "h-full w-[114px] max-h-[152px] sm:w-[126px] sm:max-h-[168px]"
            : "h-full w-[92px] max-h-[152px] sm:w-[102px] sm:max-h-[168px]"
          : cn("w-full", tall ? "h-[338px]" : "h-[180px]"),
      )}
    >
      {tall ? (
        <Image
          src={gallery.tallSrc}
          alt=""
          fill
          className={imageFit}
          sizes={horizontal ? "126px" : "295px"}
        />
      ) : (
        <>
          <Image
            src={gallery.shortOverlaySrc}
            alt=""
            fill
            className={cn(
              horizontal ? "object-contain object-center" : "object-cover object-top",
            )}
            sizes={horizontal ? "102px" : "295px"}
          />
          <Image
            src={gallery.shortCoverSrc}
            alt=""
            fill
            className={imageFit}
            sizes={horizontal ? "102px" : "295px"}
          />
        </>
      )}
    </div>
  );
}

function MissionTileTrack({
  pattern,
  gallery,
  idPrefix,
  axis,
}: {
  pattern: TileVariant[];
  gallery: AboutPageData["mission"]["gallery"];
  idPrefix: string;
  axis: MarqueeAxis;
}) {
  return pattern.map((variant, index) => (
    <MissionTile
      key={`${idPrefix}-${variant}-${index}`}
      variant={variant}
      gallery={gallery}
      axis={axis}
    />
  ));
}

function MissionMarqueeColumn({
  pattern,
  gallery,
  idPrefix,
  reverse = false,
  durationClass,
  staticOnly = false,
  axis,
  className,
}: {
  pattern: TileVariant[];
  gallery: AboutPageData["mission"]["gallery"];
  idPrefix: string;
  reverse?: boolean;
  durationClass: string;
  staticOnly?: boolean;
  axis: MarqueeAxis;
  className?: string;
}) {
  const vertical = axis === "vertical";
  const tiles = (
    <MissionTileTrack
      pattern={pattern}
      gallery={gallery}
      idPrefix={idPrefix}
      axis={axis}
    />
  );

  if (staticOnly) {
    return (
      <div
        className={cn(
          "flex min-h-0 min-w-0 overflow-hidden",
          vertical
            ? "h-full flex-col gap-2 lg:w-[295px]"
            : "h-full w-full flex-row gap-2",
          className,
        )}
      >
        {tiles}
      </div>
    );
  }

  return (
    <Marquee
      vertical={vertical}
      reverse={reverse}
      pauseOnHover
      repeat={2}
      className={cn(
        "about-mission__marquee-column min-h-0 min-w-0 p-0 [--gap:8px]",
        vertical
          ? "about-mission__marquee-column--vertical h-full flex-1 lg:w-[295px] lg:shrink-0"
          : "about-mission__marquee-column--horizontal h-full w-full max-w-full",
        durationClass,
        className,
      )}
    >
      {tiles}
    </Marquee>
  );
}

export function AboutMissionGallery({ gallery }: AboutMissionGalleryProps) {
  const reduceMotion = useReducedMotion();
  const staticOnly = Boolean(reduceMotion);

  return (
    <div className="about-mission__gallery relative w-full min-w-0 lg:h-full lg:min-h-0">
      {/* Mobile: two horizontal marquee rows (CSS breakpoint — no JS) */}
      <div className="relative h-[314px] w-full overflow-hidden sm:h-[346px] lg:hidden">
        <div className="flex h-full min-h-0 flex-col gap-2.5">
          <MissionMarqueeColumn
            pattern={LEFT_PATTERN}
            gallery={gallery}
            idPrefix="mobile-left"
            durationClass="[--duration:24s]"
            staticOnly={staticOnly}
            axis="horizontal"
            className="min-h-0 flex-1"
          />
          <MissionMarqueeColumn
            pattern={RIGHT_PATTERN}
            gallery={gallery}
            idPrefix="mobile-right"
            reverse
            durationClass="[--duration:28s]"
            staticOnly={staticOnly}
            axis="horizontal"
            className="min-h-0 flex-1"
          />
        </div>
        {!reduceMotion ? (
          <>
            <div
              className="about-mission__marquee-fade about-mission__marquee-fade--edge-start"
              aria-hidden
            />
            <div
              className="about-mission__marquee-fade about-mission__marquee-fade--edge-end"
              aria-hidden
            />
          </>
        ) : null}
      </div>

      {/* Desktop: vertical columns */}
      <div className="relative hidden h-full min-h-0 w-full overflow-hidden lg:block">
        <div className="flex h-full min-h-0 w-full flex-row items-stretch justify-center gap-3">
          <MissionMarqueeColumn
            pattern={LEFT_PATTERN}
            gallery={gallery}
            idPrefix="desktop-left"
            durationClass="[--duration:20s]"
            staticOnly={staticOnly}
            axis="vertical"
          />
          <MissionMarqueeColumn
            pattern={RIGHT_PATTERN}
            gallery={gallery}
            idPrefix="desktop-right"
            reverse
            durationClass="[--duration:20s]"
            staticOnly={staticOnly}
            axis="vertical"
          />
        </div>
        {!reduceMotion ? (
          <>
            <div
              className="about-mission__marquee-fade about-mission__marquee-fade--top"
              aria-hidden
            />
            <div
              className="about-mission__marquee-fade about-mission__marquee-fade--bottom"
              aria-hidden
            />
          </>
        ) : null}
      </div>
    </div>
  );
}