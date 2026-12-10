"use client";

import type { ReactNode } from "react";

import { ServicesHeroSkyDrift } from "@/components/pages/services/services-hero-sky-drift";

type HeroAsciiSkyDriftShellProps = {
  active?: boolean;
  children: ReactNode;
  className?: string;
};

/** Keeps ASCII glyphs on the same slow pan as the services/about sky frame */
export function HeroAsciiSkyDriftShell({
  active = true,
  children,
  className = "services-hero-frame-viewport pointer-events-none absolute inset-0",
}: HeroAsciiSkyDriftShellProps) {
  return (
    <div className={className}>
      <ServicesHeroSkyDrift active={active} className="absolute inset-0">
        <div className="services-hero-frame-bleed absolute inset-0">{children}</div>
      </ServicesHeroSkyDrift>
    </div>
  );
}