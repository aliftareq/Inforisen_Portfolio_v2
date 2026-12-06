import { AboutBrandMarqueeSection } from "@/components/pages/about/about-brand-marquee-section";
import { AboutHeroSection } from "@/components/pages/about/about-hero-section";
import { AboutMissionSection } from "@/components/pages/about/about-mission-section";
import { AboutStorySection } from "@/components/pages/about/about-story-section";
import { AboutTeamIntroSection } from "@/components/pages/about/about-team-intro-section";
import { AboutWhyWorkSection } from "@/components/pages/about/about-why-work-section";
import { FaqSection } from "@/components/pages/homepage/faq-section";
import { AiAvatarSection } from "@/components/shared/ai-avatar-section";
import { Navbar } from "@/components/shared/navbar";

const navbarChromeClassName =
  "col-start-1 row-start-1 self-start !px-[max(1.5rem,calc((100%-1320px)/2))] pt-[max(2.25rem,env(safe-area-inset-top))] pb-3";

export function AboutPage() {
  return (
    <div className="grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col bg-white">
        <AboutHeroSection />
        <AboutTeamIntroSection />
        <AboutBrandMarqueeSection />
        <AboutStorySection />
        <AboutMissionSection />
        <AboutWhyWorkSection />
        <FaqSection />
        <AiAvatarSection />
      </div>
      <Navbar floating className={navbarChromeClassName} />
    </div>
  );
}