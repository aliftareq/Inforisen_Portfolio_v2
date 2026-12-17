"use client";

import { ServicesHeroFrameReveal } from "@/components/pages/services/services-hero-frame-reveal";

type ServicesHeroFrameBackgroundProps = {
  frameMarkup: string;
  inView?: boolean;
};

/** Inlined sky frame SVG (gradient + glow); ASCII is the live canvas layer above. */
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