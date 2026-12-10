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
}: {
  variant: TileVariant;
  gallery: AboutMissionGalleryProps["gallery"];
}) {
  const tall = variant === "tall";
  return (
    <div
      className={cn(
        "relative w-full shrink-0 overflow-hidden rounded-2xl bg-[rgba(49,49,49,0.66)]",
        tall ? "h-[338px]" : "h-[180px]",
      )}
    >
      {tall ? (
        <Image
          src={gallery.tallSrc}
          alt=""
          fill
          className="object-cover"
          sizes="295px"
        />
      ) : (
        <>
          <Image
            src={gallery.shortOverlaySrc}
            alt=""
            fill
            className="object-cover object-top"
            sizes="295px"
          />
          <Image
            src={gallery.shortCoverSrc}
            alt=""
            fill
            className="object-cover"
            sizes="295px"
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
}: {
  pattern: TileVariant[];
  gallery: AboutMissionGalleryProps["gallery"];
  idPrefix: string;
}) {
  return pattern.map((variant, index) => (
    <MissionTile
      key={`${idPrefix}-${variant}-${index}`}
      variant={variant}
      gallery={gallery}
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
}: {
  pattern: TileVariant[];
  gallery: AboutMissionGalleryProps["gallery"];
  idPrefix: string;
  reverse?: boolean;
  durationClass: string;
  staticOnly?: boolean;
}) {
  const tiles = (
    <MissionTileTrack
      pattern={pattern}
      gallery={gallery}
      idPrefix={idPrefix}
    />
  );

  if (staticOnly) {
    return (
      <div className="flex h-full w-[295px] shrink-0 flex-col gap-2 overflow-hidden">
        {tiles}
      </div>
    );
  }

  return (
    <Marquee
      vertical
      reverse={reverse}
      repeat={2}
      className={cn(
        "h-full w-[295px] min-h-0 shrink-0 p-0 [--gap:8px]",
        durationClass,
      )}
    >
      {tiles}
    </Marquee>
  );
}

export function AboutMissionGallery({ gallery }: AboutMissionGalleryProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-[560px] w-full min-h-0 shrink-0 overflow-hidden lg:h-[950px] lg:w-[602px]">
      <div className="about-mission__fade-bottom" aria-hidden>
        <div className="about-mission__fade-bottom__inner">
          <div className="about-mission__fade-gradient size-full" />
        </div>
      </div>
      <div
        className="about-mission__fade-gradient pointer-events-none absolute inset-x-0 top-0 z-10 h-[183px] lg:hidden"
        aria-hidden
      />
      <div className="flex h-full gap-3 overflow-hidden">
        <MissionMarqueeColumn
          pattern={LEFT_PATTERN}
          gallery={gallery}
          idPrefix="left"
          durationClass="[--duration:28s]"
          staticOnly={Boolean(reduceMotion)}
        />
        <MissionMarqueeColumn
          pattern={RIGHT_PATTERN}
          gallery={gallery}
          idPrefix="right"
          reverse
          durationClass="[--duration:32s]"
          staticOnly={Boolean(reduceMotion)}
        />
      </div>
    </div>
  );
}