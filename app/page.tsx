import { AboutSection } from "@/components/pages/homepage/about-section";
import { BrandSection } from "@/components/pages/homepage/brand-section";
import { HeroSection } from "@/components/pages/homepage/hero-section";
import { ProjectsSection } from "@/components/pages/homepage/projects-section";
import { ServicesSection } from "@/components/pages/homepage/services-section";
import { HumanXAiSection } from "@/components/pages/homepage/human-x-ai-section";
import { TestimonialsSection } from "@/components/shared/testimonials-section";
import { FaqSection } from "@/components/pages/homepage/faq-section";
import { ContactSection } from "@/components/shared/contact-section";
import { BlogSection } from "@/components/pages/homepage/blog-section";
import { AiAvatarSection } from "@/components/shared/ai-avatar-section";
import { IdeasToShapeSection } from "@/components/pages/homepage/ideas-to-shape-section";
import { WhyChooseUsSection } from "@/components/pages/homepage/why-choose-us-section";
import { Navbar } from "@/components/shared/navbar";
import { floatingNavbarChromeClassName } from "@/lib/floating-navbar-chrome";

export default function Home() {
  return (
    <div className="grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col">
        <HeroSection />
        <BrandSection />
        <AboutSection />
        <ProjectsSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <IdeasToShapeSection />
        <HumanXAiSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
        <BlogSection />
        <AiAvatarSection />
      </div>
      <Navbar
        variant="overlay"
        entranceMotion
        className={floatingNavbarChromeClassName}
      />
    </div>
  );
}