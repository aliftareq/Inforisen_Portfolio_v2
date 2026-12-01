"use client";

import Image from "next/image";

import type { BrandLogo, BrandLogoRow, BrandMarqueeLayout, BrandMarqueeMotion } from "@/types/home/brand";
import { cn } from "@/lib/utils";

type BrandMarqueeTrackProps = {
  row: BrandLogoRow;
  logos: BrandLogo[];
  layout: BrandMarqueeLayout;
  marquee: BrandMarqueeMotion;
  direction: "left" | "right";
};

function BrandLogoCard({ logo, className }: { logo: BrandLogo; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-[84px] w-[144px] shrink-0 items-center justify-center rounded-[7.2px]",
        "border-[0.6px] border-[#ececec] bg-[#f9f9f9]",
        className,
      )}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        className="w-auto max-w-[71px] object-contain"
        style={{ maxHeight: logo.height }}
      />
    </div>
  );
}

export function BrandMarqueeTrack({
  row,
  logos,
  layout,
  marquee,
  direction,
}: BrandMarqueeTrackProps) {
  const logoById = Object.fromEntries(logos.map((logo) => [logo.id, logo]));
  const cardStep = layout.cardWidthPx + layout.cardGapPx;
  const trackInsetPx =
    layout.groupLeftPx + row.leftInGroupPx + row.skipLeadingLogos * cardStep;

  const copies = Math.max(2, marquee.loopCopies);
  const sequence = Array.from({ length: copies }, () => row.logoIds).flat();

  return (
    <div
      className="absolute right-0 left-0 h-[84px] overflow-hidden"
      style={{ top: layout.groupTopPx + row.topInGroupPx }}
      aria-label={`${row.visibleLogoCount} partner logos`}
    >
      <div
        className={cn(
          "brand-marquee-track flex w-max items-center gap-2",
          direction === "left" ? "brand-marquee-track--left" : "brand-marquee-track--right",
        )}
        style={{
          paddingLeft: trackInsetPx,
          animationDuration: `${marquee.durationSeconds}s`,
        }}
      >
        {sequence.map((logoId, index) => {
          const logo = logoById[logoId];
          if (!logo) return null;
          const patternIndex = index % row.logoIds.length;
          return (
            <BrandLogoCard
              key={`${row.id}-${logoId}-${index}`}
              logo={logo}
              className={
                patternIndex === 1 && row.id === "row-top"
                  ? "border-[#ececec]"
                  : "border-[rgba(236,236,236,0.74)]"
              }
            />
          );
        })}
      </div>
    </div>
  );
}