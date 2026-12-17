"use client";

import type { ReactNode } from "react";

import { HeroSkyDrift } from "@/components/shared/hero-sky-drift";

type HeroAsciiFrameShellProps = {
  active?: boolean;
  children: ReactNode;
  className?: string;
  /** Slow X/Y pan on the ASCII layer (off by default — matches home). Clouds drift via SVG CSS. */
  drift?: boolean;
};

/** Viewport + bleed wrapper for curved-sky ASCII (optional drift). */
export function HeroAsciiFrameShell({
  active = true,
  children,
  className = "services-hero-frame-viewport pointer-events-none absolute inset-0",
  drift = false,
}: HeroAsciiFrameShellProps) {
  const bleed = (
    <div className="services-hero-frame-bleed absolute inset-0">{children}</div>
  );

  return (
    <div className={className}>
      {drift ? (
        <HeroSkyDrift active={active} className="absolute inset-0">
          {bleed}
        </HeroSkyDrift>
      ) : (
        bleed
      )}
    </div>
  );
}