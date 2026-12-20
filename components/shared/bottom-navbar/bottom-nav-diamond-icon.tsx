import {
  BOTTOM_NAV_DIAMOND_PATH,
  BOTTOM_NAV_DIAMOND_VIEWBOX,
} from "@/lib/build-bottom-nav-bar-path";
import { cn } from "@/lib/utils";

type BottomNavDiamondIconProps = {
  className?: string;
  variant?: "default" | "on-dark";
};

/** Figma diamond only — home icon lives on the scroll hit target. */
export function BottomNavDiamondIcon({
  className,
  variant = "default",
}: BottomNavDiamondIconProps) {
  const fill = variant === "on-dark" ? "#FFFFFF" : "#000000";

  return (
    <svg
      viewBox={BOTTOM_NAV_DIAMOND_VIEWBOX}
      width={68}
      height={67}
      className={cn("block shrink-0", className)}
      aria-hidden
    >
      <path d={BOTTOM_NAV_DIAMOND_PATH} fill={fill} />
    </svg>
  );
}