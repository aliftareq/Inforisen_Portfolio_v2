"use client";

import { ServicesHeroFrameReveal } from "@/components/pages/services/services-hero-frame-reveal";

import "@/styles/services-hero-frame.css";

type ServicesHeroFrameBackgroundProps = {
  frameMarkup: string;
  inView?: boolean;
};

/** Full Figma `Frame 2147243690` hero background (1920×920) with drifting cloud groups. */
export function ServicesHeroFrameBackground({
  frameMarkup,
  inView = true,
}: ServicesHeroFrameBackgroundProps) {
  return (
    <ServicesHeroFrameReveal active={inView}>
      <div
        className="services-hero-frame-root"
        dangerouslySetInnerHTML={{ __html: frameMarkup }}
      />
    </ServicesHeroFrameReveal>
  );
}