import { BrandMarqueeTrack } from "@/components/pages/homepage/brand-marquee-track";
import { brandData } from "@/data/home/brand";
import { cn } from "@/lib/utils";

type BrandSectionProps = {
  className?: string;
  /** When false, only the logo marquee strip is shown (e.g. About page). */
  showHeading?: boolean;
};

export function BrandSection({
  className,
  showHeading = true,
}: BrandSectionProps) {
  const { heading, logos, layout, rows, marquee } = brandData;

  const stripWidthPx = 1320;
  const leftMaskPercent = (layout.leftMaskPx / stripWidthPx) * 100;
  const leftMaskBottomPercent =
    (layout.leftMaskPxBottom / stripWidthPx) * 100;
  const fadeWidthPercent = (layout.leftFadeWidthPx / stripWidthPx) * 100;
  const rowSplitTopPx = rows.find((r) => r.id === "row-bottom")?.topInGroupPx ?? 92;

  return (
    <section
      className={cn("relative w-full bg-white", className)}
      aria-labelledby={showHeading ? "brand-section-heading" : undefined}
      aria-label={showHeading ? undefined : "Partner logos"}
    >
      <div
        className={cn(
          "info_container flex flex-col items-center pb-16",
          showHeading ? "gap-[35px] pt-[60px]" : "pt-[30px]",
        )}
      >
        {showHeading ? (
          <p
            id="brand-section-heading"
            className="text-center text-base leading-[1.35] font-headline text-[#0d1201]"
          >
            {heading.prefix}
            <span className="font-semibold text-brand">{heading.highlight}</span>
            {heading.suffix}
          </p>
        ) : null}

        {/* 26086:31908 — 1320×176 clip */}
        <div className="relative h-[176px] w-full max-w-[1320px] overflow-hidden">
          {rows.map((row) => (
            <BrandMarqueeTrack
              key={row.id}
              row={row}
              logos={logos}
              layout={layout}
              marquee={marquee}
              direction={row.id === "row-top" ? "right" : "left"}
            />
          ))}

          {/* Left masks — top row (Figma); bottom band shifted left for staggered row */}
          <div
            className="pointer-events-none absolute top-0 left-0 z-20 h-[92px] bg-white"
            style={{ width: `${leftMaskPercent}%` }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute left-0 z-20 bg-white"
            style={{
              top: rowSplitTopPx,
              height: 176 - rowSplitTopPx,
              width: `${leftMaskBottomPercent}%`,
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute top-0 z-20 h-[92px] bg-gradient-to-r from-white from-[8%] to-transparent"
            style={{
              left: `${leftMaskPercent}%`,
              width: `${fadeWidthPercent}%`,
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute z-20 bg-gradient-to-r from-white from-[8%] to-transparent"
            style={{
              top: rowSplitTopPx,
              height: 176 - rowSplitTopPx,
              left: `${leftMaskBottomPercent}%`,
              width: `${fadeWidthPercent}%`,
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute top-0 right-0 z-20 h-[176px] bg-gradient-to-l from-white from-[8%] to-transparent"
            style={{ width: `${fadeWidthPercent}%` }}
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}