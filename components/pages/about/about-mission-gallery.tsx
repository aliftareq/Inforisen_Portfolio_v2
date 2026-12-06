import Image from "next/image";

import type { AboutPageData } from "@/types/about/page";

type AboutMissionGalleryProps = {
  gallery: AboutPageData["mission"]["gallery"];
};

type TileSpec = { variant: "tall" | "short"; key: string };

const LEFT_PATTERN: TileSpec["variant"][] = [
  "tall",
  "short",
  "tall",
  "short",
  "tall",
];

const RIGHT_PATTERN: TileSpec["variant"][] = [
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
  variant: TileSpec["variant"];
  gallery: AboutMissionGalleryProps["gallery"];
}) {
  const tall = variant === "tall";
  return (
    <div
      className={`relative w-full shrink-0 overflow-hidden rounded-2xl bg-[rgba(49,49,49,0.66)] ${
        tall ? "h-[338px]" : "h-[180px]"
      }`}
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

function MissionColumn({
  pattern,
  direction,
  gallery,
  prefix,
}: {
  pattern: TileSpec["variant"][];
  direction: "up" | "down";
  gallery: AboutMissionGalleryProps["gallery"];
  prefix: string;
}) {
  const sequence = [...pattern, ...pattern].map((variant, index) => ({
    variant,
    key: `${prefix}-${variant}-${index}`,
  }));

  return (
    <div
      className={`about-mission__column w-[295px] ${
        direction === "up" ? "about-mission__column--up" : "about-mission__column--down"
      }`}
    >
      {sequence.map((tile) => (
        <MissionTile key={tile.key} variant={tile.variant} gallery={gallery} />
      ))}
    </div>
  );
}

export function AboutMissionGallery({ gallery }: AboutMissionGalleryProps) {
  return (
    <div className="relative h-full min-h-[560px] w-full overflow-hidden lg:min-h-[950px] lg:w-[602px]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[183px] bg-gradient-to-b from-black to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[183px] bg-gradient-to-t from-black to-transparent" />
      <div className="flex gap-3">
        <MissionColumn
          pattern={LEFT_PATTERN}
          direction="up"
          gallery={gallery}
          prefix="left"
        />
        <MissionColumn
          pattern={RIGHT_PATTERN}
          direction="down"
          gallery={gallery}
          prefix="right"
        />
      </div>
    </div>
  );
}