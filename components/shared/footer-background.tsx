import { cn } from "@/lib/utils";

/**
 * Figma 26086:33206 — cap artboards with responsive variants.
 * Fixed height + uniform slice per breakpoint: one path each, no 3-piece seams.
 * Outer radius clips on narrow widths when path corners are outside the viewport.
 */
const FOOTER_CAP_HEIGHT = "3.25rem";

const FOOTER_CORNER_R =
  "clamp(1.5rem,calc(48px*100cqw/1880px),3rem)";

const FOOTER_CAP_VIEWBOX_DESKTOP = "0 0 1880 52";

const FOOTER_CAP_PATH_DESKTOP =
  "M0 52V48C0 21.4903 21.4903 0 48 0H838.116C859.948 0 877.98 16.4454 893.784 31.5079C905.806 42.9657 922.081 50 940 50C957.919 50 974.194 42.9657 986.216 31.5079C1002.02 16.4454 1020.05 0 1041.88 0H1832C1858.51 0 1880 21.4903 1880 48V52H0Z";

const FOOTER_CAP_VIEWBOX_MOBILE = "0 0 1024 40";

const FOOTER_CAP_PATH_MOBILE =
  "M0 40V24A24 24 0 0 1 24 0H460C471.14 0 480.35 12.5 488.41 23.95C494.55 32.65 502.85 38 512 38C521.15 38 529.45 32.65 535.59 23.95C543.65 12.5 552.86 0 564 0H1000A24 24 0 0 1 1024 24V40Z";

const FOOTER_CAP_VIEWBOX_TABLET = "0 0 1024 46";

const FOOTER_CAP_PATH_TABLET =
  "M0 46V32A32 32 0 0 1 32 0H442C457 0 469.39 14.47 480.25 27.73C488.51 37.81 499.69 44 512 44C524.31 44 535.49 37.81 543.75 27.73C554.61 14.47 567 0 582 0H992A32 32 0 0 1 1024 32V46Z";

type FooterBackgroundProps = {
  className?: string;
};

function FooterCapSvg({
  viewBox,
  path,
}: {
  viewBox: string;
  path: string;
}) {
  return (
    <svg
      className="block h-full w-full"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMin slice"
      aria-hidden
    >
      <path fill="#000" d={path} />
    </svg>
  );
}

export function FooterBackground({ className }: FooterBackgroundProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex flex-col",
        className,
      )}
      aria-hidden
    >
      <div className="block w-full shrink-0 overflow-hidden sm:hidden h-10 rounded-t-3xl">
        <FooterCapSvg
          viewBox={FOOTER_CAP_VIEWBOX_MOBILE}
          path={FOOTER_CAP_PATH_MOBILE}
        />
      </div>

      <div className="hidden w-full shrink-0 overflow-hidden sm:block lg:hidden h-[2.875rem] rounded-t-[2rem]">
        <FooterCapSvg
          viewBox={FOOTER_CAP_VIEWBOX_TABLET}
          path={FOOTER_CAP_PATH_TABLET}
        />
      </div>

      <div
        className="hidden w-full shrink-0 overflow-hidden lg:block"
        style={{
          height: FOOTER_CAP_HEIGHT,
          borderTopLeftRadius: FOOTER_CORNER_R,
          borderTopRightRadius: FOOTER_CORNER_R,
        }}
      >
        <FooterCapSvg
          viewBox={FOOTER_CAP_VIEWBOX_DESKTOP}
          path={FOOTER_CAP_PATH_DESKTOP}
        />
      </div>

      <div
        className={cn(
          "-mt-px min-h-0 w-full flex-1 bg-black",
          "rounded-b-[1.5rem] lg:rounded-b-[clamp(1.5rem,calc(48px*100cqw/1880px),3rem)]",
        )}
      />
    </div>
  );
}