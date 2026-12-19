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
  /** Single width for both edges — keep left/right overlay math identical */
  const edgeFadeWidthPx = layout.rightFadeWidthPx;
  const edgeFadeWidthPercent = (edgeFadeWidthPx / stripWidthPx) * 100;
  const edgeFadeStyle = { width: `${edgeFadeWidthPercent}%` };
  const edgeFadeBase =
    "pointer-events-none absolute top-0 z-20 h-full from-white from-[8%] to-transparent";

  return (
    <section
      className={cn("relative w-full bg-white", className)}
      aria-labelledby={showHeading ? "brand-section-heading" : undefined}
      aria-label={showHeading ? undefined : "Partner logos"}
    >
      <div
        className={cn(
          "info_container flex flex-col items-center",
          showHeading
            ? "gap-[35px] pb-16 pt-[60px]"
            : "pb-8 pt-[30px]",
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

          <div
            className={cn(edgeFadeBase, "left-0 bg-gradient-to-r")}
            style={edgeFadeStyle}
            aria-hidden
          />
          <div
            className={cn(edgeFadeBase, "right-0 bg-gradient-to-l")}
            style={edgeFadeStyle}
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}