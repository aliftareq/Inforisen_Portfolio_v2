import { cn } from "@/lib/utils";

const LOGO_MARK_1X = "/images/shared/logo-mark.png";
const LOGO_MARK_2X = "/images/shared/logo-mark@2x.png";
const LOGO_MARK_SRC_SET = [
  `${LOGO_MARK_1X} 1x`,
  `${LOGO_MARK_2X} 2x`,
  "/images/shared/logo-mark@3x.png 3x",
  "/images/shared/logo-mark@4x.png 4x",
].join(", ");

/** CSS layout box — integers avoid subpixel softening when downscaled. */
const MARK_LAYOUT_W = 25;
const MARK_LAYOUT_H = 24;
/** @2x asset pixels (matches files on disk). */
const MARK_INTRINSIC_W = 51;
const MARK_INTRINSIC_H = 47;

type LogoMarkProps = {
  className?: string;
  priority?: boolean;
  /** Paint above nearby `backdrop-filter` panels (contact form badge). */
  aboveBlur?: boolean;
};

/** Figma 26198:10484 — circular badge with crisp mark (hi-DPI srcSet) */
export function LogoMark({
  className,
  priority = false,
  aboveBlur = false,
}: LogoMarkProps) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-[#0474ea] p-2",
        "shadow-[0_2px_3px_rgba(0,0,0,0.12)]",
        aboveBlur && "relative z-10",
        className,
      )}
    >
      <span
        className="relative block shrink-0"
        style={{
          width: MARK_LAYOUT_W,
          height: MARK_LAYOUT_H,
        }}
      >
        <img
          src={LOGO_MARK_2X}
          srcSet={LOGO_MARK_SRC_SET}
          sizes={`${MARK_LAYOUT_W}px`}
          alt=""
          width={MARK_INTRINSIC_W}
          height={MARK_INTRINSIC_H}
          decoding="sync"
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          className="pointer-events-none block size-full object-contain"
          aria-hidden
        />
      </span>
    </span>
  );
}