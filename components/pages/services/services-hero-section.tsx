import { ServicesHeroSectionShell } from "@/components/pages/services/services-hero-section-shell";
import { servicesPageData } from "@/data/services/page";
import { getServicesHeroFrameSvgMarkup } from "@/lib/services/prepare-hero-frame-svg";

export function ServicesHeroSection() {
  const frameMarkup = getServicesHeroFrameSvgMarkup();

  return (
    <ServicesHeroSectionShell
      hero={servicesPageData.hero}
      frameMarkup={frameMarkup}
    />
  );
}