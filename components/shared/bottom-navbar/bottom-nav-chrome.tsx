"use client";

import type { CSSProperties } from "react";

import { BottomNavDiamondIcon } from "@/components/shared/bottom-navbar/bottom-nav-diamond-icon";
import {
  BOTTOM_NAV_FRAME_HEIGHT_PX,
  buildBarPath,
} from "@/lib/build-bottom-nav-bar-path";
import { cn } from "@/lib/utils";

export type BottomNavChromeVariant = "default" | "on-dark";

export { BOTTOM_NAV_FRAME_HEIGHT_PX };

type BottomNavChromeProps = {
  width: number;
  className?: string;
  variant?: BottomNavChromeVariant;
};

export function BottomNavChrome({
  width,
  className,
  variant = "default",
}: BottomNavChromeProps) {
  const fill = variant === "on-dark" ? "#FFFFFF" : "#000000";
  const safeWidth = Math.max(280, Math.round(width));
  const path = buildBarPath(safeWidth);

  return (
    <div
      className={cn("relative w-full", className)}
      style={{
        height: BOTTOM_NAV_FRAME_HEIGHT_PX,
        "--bottom-nav-chrome-fill": fill,
      } as CSSProperties}
    >
      <svg
        viewBox={`0 0 ${safeWidth} ${BOTTOM_NAV_FRAME_HEIGHT_PX}`}
        className="block h-[92px] w-full"
        aria-hidden
        suppressHydrationWarning
      >
        <path d={path} fill={fill} />
      </svg>

      <div className="pointer-events-none absolute left-1/2 top-[-2px] z-10 -translate-x-1/2">
        <BottomNavDiamondIcon variant={variant} />
      </div>
    </div>
  );
}