import { ServicesHeroFrameReveal } from "@/components/pages/services/services-hero-frame-reveal";
import { getHeroFrameSvgMarkup } from "@/lib/services/prepare-hero-frame-svg";

import "@/styles/services-hero-frame.css";

/** Full Figma `Frame 2147243690` hero background (1920×920) with drifting cloud groups. */
export function ServicesHeroFrameBackground() {
  return (
    <ServicesHeroFrameReveal>
      <div
        className="services-hero-frame-root"
        dangerouslySetInnerHTML={{ __html: getHeroFrameSvgMarkup() }}
      />
    </ServicesHeroFrameReveal>
  );
}