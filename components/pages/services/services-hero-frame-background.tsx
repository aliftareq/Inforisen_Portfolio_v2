"use client";

import { ServicesHeroFrameReveal } from "@/components/pages/services/services-hero-frame-reveal";

import "@/styles/services-hero-frame.css";

type ServicesHeroFrameBackgroundProps = {
  frameMarkup: string;
  inView?: boolean;
};

/** Inlined About hero frame SVG with drifting cloud groups. */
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