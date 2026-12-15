"use client";

import type { ReactNode } from "react";

import { HeroSkyDrift } from "@/components/shared/hero-sky-drift";

type HeroAsciiFrameShellProps = {
  active?: boolean;
  children: ReactNode;
  className?: string;
  /** `/services` keeps sky static; other routes pan frame + ASCII together */
  drift?: boolean;
};

/** Viewport + bleed wrapper for curved-sky ASCII (optional drift). */
export function HeroAsciiFrameShell({
  active = true,
  children,
  className = "services-hero-frame-viewport pointer-events-none absolute inset-0",
  drift = true,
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