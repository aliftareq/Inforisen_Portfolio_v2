import { CareersBenefitsSection } from "./careers-benefits-section";
import { CareersGallerySection } from "./careers-gallery-section";
import { CareersHeroSection } from "./careers-hero-section";
import { CareersIntroSection } from "./careers-intro-section";
import { CareersOpeningsSection } from "./careers-openings-section";
import { FaqSection } from "@/components/pages/homepage/faq-section";
import { AiAvatarSection } from "@/components/shared/ai-avatar-section";
import { Navbar } from "@/components/shared/navbar";
import { careersPageData } from "@/data/careers/page";
import "@/styles/careers-page.css";

const navbarChromeClassName =
  "col-start-1 row-start-1 self-start !px-[max(1rem,calc((100%-1320px)/2))] sm:!px-[max(1.5rem,calc((100%-1320px)/2))] pt-[max(2.25rem,env(safe-area-inset-top))] pb-3";

export function CareersPage() {
  const { hero, highlights, openings, benefits, gallery } = careersPageData;

  return (
    <div className="careers-page grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col overflow-x-clip bg-white">
        <CareersHeroSection hero={hero} />
        <CareersIntroSection
          bannerVideo={hero.assets.bannerVideo}
          highlights={highlights}
        />
        <CareersOpeningsSection data={openings} />
        <CareersBenefitsSection data={benefits} />
        <CareersGallerySection gallery={gallery} />
        <FaqSection />
        <AiAvatarSection />
      </div>
      <Navbar floating className={navbarChromeClassName} />
    </div>
  );
}