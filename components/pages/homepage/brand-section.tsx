import Image from "next/image";

import { brandData } from "@/data/home/brand";
import type { BrandLogo } from "@/types/home/brand";
import { cn } from "@/lib/utils";

type BrandSectionProps = {
  className?: string;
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

export function BrandSection({ className }: BrandSectionProps) {
  const { heading, logos, layout, rows } = brandData;
  const logoById = Object.fromEntries(logos.map((logo) => [logo.id, logo]));
  const cardStep = layout.cardWidthPx + layout.cardGapPx;

  const leftMaskPercent = (layout.leftMaskPx / 1320) * 100;
  const fadeWidthPercent = (layout.leftFadeWidthPx / 1320) * 100;

  return (
    <section
      className={cn("relative w-full bg-white", className)}
      aria-labelledby="brand-section-heading"
    >
      <div className="info_container flex flex-col items-center gap-[35px] pt-[60px] pb-16">
        <p
          id="brand-section-heading"
          className="text-center text-base leading-[1.35] font-[510] text-[#0d1201]"
        >
          {heading.prefix}
          <span className="font-semibold text-brand">{heading.highlight}</span>
          {heading.suffix}
        </p>

        {/* 26086:31908 — 1320×176 clip */}
        <div className="relative h-[176px] w-full max-w-[1320px] overflow-hidden">
          {/* 26086:31909 */}
          <div
            className="absolute"
            style={{
              left: layout.groupLeftPx,
              top: layout.groupTopPx,
            }}
          >
            {rows.map((row) => {
              const visibleIds = row.logoIds.slice(row.skipLeadingLogos);
              const rowLeft =
                row.leftInGroupPx + row.skipLeadingLogos * cardStep;

              return (
                <div
                  key={row.id}
                  className="absolute flex items-center gap-2"
                  style={{
                    top: row.topInGroupPx,
                    left: rowLeft,
                  }}
                  aria-label={`${row.visibleLogoCount} partner logos`}
                >
                  {visibleIds.map((logoId, index) => {
                    const logo = logoById[logoId];
                    if (!logo) return null;
                    return (
                      <BrandLogoCard
                        key={`${row.id}-${logoId}-${index}`}
                        logo={logo}
                        className={
                          /* First fully visible cell (after fade peek) — Figma 31911 */
                          index === 1 && row.id === "row-top"
                            ? "border-[#ececec]"
                            : "border-[rgba(236,236,236,0.74)]"
                        }
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* 26086:32180 / 32181 */}
          <div
            className="pointer-events-none absolute top-[-8px] left-0 z-20 h-[190px] bg-white"
            style={{ width: `${leftMaskPercent}%` }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute top-[-8px] z-20 h-[190px] bg-gradient-to-r from-white from-[8%] to-transparent"
            style={{
              left: `${leftMaskPercent}%`,
              width: `${fadeWidthPercent}%`,
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute top-[-7px] right-0 z-20 h-[190px] bg-gradient-to-l from-white from-[8%] to-transparent"
            style={{ width: `${fadeWidthPercent}%` }}
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}