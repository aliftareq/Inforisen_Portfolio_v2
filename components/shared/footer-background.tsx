import { cn } from "@/lib/utils";

/**
 * Figma 26086:33206 — single cap artboard (1880×52).
 * Fixed height + uniform slice: one path, no 3-piece seams / shoulder white gaps.
 * Outer radius clips on narrow widths when path corners are outside the viewport.
 */
const FOOTER_CAP_HEIGHT = "3.25rem";

const FOOTER_CORNER_R =
  "clamp(1.5rem,calc(48px*100cqw/1880px),3rem)";

const FOOTER_CAP_VIEWBOX = "0 0 1880 52";

const FOOTER_CAP_PATH =
  "M0 52V48C0 21.4903 21.4903 0 48 0H838.116C859.948 0 877.98 16.4454 893.784 31.5079C905.806 42.9657 922.081 50 940 50C957.919 50 974.194 42.9657 986.216 31.5079C1002.02 16.4454 1020.05 0 1041.88 0H1832C1858.51 0 1880 21.4903 1880 48V52H0Z";

type FooterBackgroundProps = {
  className?: string;
};

export function FooterBackground({ className }: FooterBackgroundProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex flex-col",
        className,
      )}
      aria-hidden
    >
      <div
        className="w-full shrink-0 overflow-hidden"
        style={{
          height: FOOTER_CAP_HEIGHT,
          borderTopLeftRadius: FOOTER_CORNER_R,
          borderTopRightRadius: FOOTER_CORNER_R,
        }}
      >
        <svg
          className="block h-[3.25rem] w-full"
          viewBox={FOOTER_CAP_VIEWBOX}
          preserveAspectRatio="xMidYMin slice"
          aria-hidden
        >
          <path fill="#000" d={FOOTER_CAP_PATH} />
        </svg>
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