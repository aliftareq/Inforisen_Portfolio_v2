import { ServicesHeroSectionShell } from "@/components/pages/services/services-hero-section-shell";
import { servicesPageData } from "@/data/services/page";
import { getHeroFrameSvgMarkup } from "@/lib/services/prepare-hero-frame-svg";

export function ServicesHeroSection() {
  return (
    <ServicesHeroSectionShell
      hero={servicesPageData.hero}
      frameMarkup={getHeroFrameSvgMarkup()}
    />
  );
}