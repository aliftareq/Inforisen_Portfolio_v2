"use client";

import { CareersBenefitsSection } from "./careers-benefits-section";
import { CareersGallerySection } from "./careers-gallery-section";
import { CareersHeroSection } from "./careers-hero-section";
import { CareersIntroSection } from "./careers-intro-section";
import { CareersOpeningsSection } from "./careers-openings-section";
import { CareersSectionReveal } from "./careers-section-reveal";
import { FaqSection } from "@/components/pages/homepage/faq-section";
import { AiAvatarSection } from "@/components/shared/ai-avatar-section";
import type { CareersPageData } from "@/types/careers/page";

type CareersPageRevealLayoutProps = {
  hero: CareersPageData["hero"];
  highlights: CareersPageData["highlights"];
  openings: CareersPageData["openings"];
  benefits: CareersPageData["benefits"];
  gallery: CareersPageData["gallery"];
};

export function CareersPageRevealLayout({
  hero,
  highlights,
  openings,
  benefits,
  gallery,
}: CareersPageRevealLayoutProps) {
  return (
    <>
      <CareersHeroSection hero={hero} />
      <CareersIntroSection
        bannerVideo={hero.assets.bannerVideo}
        highlights={highlights}
      />
      <CareersOpeningsSection data={openings} />
      <CareersBenefitsSection data={benefits} />
      <CareersSectionReveal>
        <CareersGallerySection gallery={gallery} />
      </CareersSectionReveal>
      <CareersSectionReveal>
        <FaqSection compactOnMobile />
      </CareersSectionReveal>
      <CareersSectionReveal>
        <AiAvatarSection />
      </CareersSectionReveal>
    </>
  );
}