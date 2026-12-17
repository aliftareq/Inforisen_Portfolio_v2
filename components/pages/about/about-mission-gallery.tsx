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
      <div className="flex h-full min-w-0 flex-1 flex-col gap-2 overflow-hidden lg:w-[295px] lg:flex-none">
        {tiles}
      </div>
    );
  }

  return (
    <Marquee
      vertical
      reverse={reverse}
      pauseOnHover
      repeat={2}
      className={cn(
        "about-mission__marquee-column h-full min-h-0 min-w-0 flex-1 self-stretch p-0 [--gap:8px] lg:w-[295px] lg:flex-none lg:shrink-0",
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
    <div className="about-mission__gallery relative h-[min(560px,72vw)] w-full min-w-0 overflow-hidden lg:h-full lg:min-h-0 lg:w-full">
      <div className="relative flex h-full min-h-0 w-full flex-row items-stretch justify-center gap-3 overflow-hidden">
        <MissionMarqueeColumn
          pattern={LEFT_PATTERN}
          gallery={gallery}
          idPrefix="left"
          durationClass="[--duration:20s]"
          staticOnly={Boolean(reduceMotion)}
        />
        <MissionMarqueeColumn
          pattern={RIGHT_PATTERN}
          gallery={gallery}
          idPrefix="right"
          reverse
          durationClass="[--duration:20s]"
          staticOnly={Boolean(reduceMotion)}
        />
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