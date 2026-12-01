import { AboutSection } from "@/components/pages/homepage/about-section";
import { BrandSection } from "@/components/pages/homepage/brand-section";
import { HeroSection } from "@/components/pages/homepage/hero-section";
import { ProjectsSection } from "@/components/pages/homepage/projects-section";
import { ServicesSection } from "@/components/pages/homepage/services-section";
import { HumanXAiSection } from "@/components/pages/homepage/human-x-ai-section";
import { TestimonialsSection } from "@/components/pages/homepage/testimonials-section";
import { FaqSection } from "@/components/pages/homepage/faq-section";
import { ContactSection } from "@/components/pages/homepage/contact-section";
import { BlogSection } from "@/components/pages/homepage/blog-section";
import { AiAvatarSection } from "@/components/pages/homepage/ai-avatar-section";
import { IdeasToShapeSection } from "@/components/pages/homepage/ideas-to-shape-section";
import { WhyChooseUsSection } from "@/components/pages/homepage/why-choose-us-section";
import { Navbar } from "@/components/shared/navbar";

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
        sticky
        entranceMotion
        className="col-start-1 row-start-1 self-start !px-[max(1.5rem,calc((100%-1320px)/2))] pt-[max(2.25rem,env(safe-area-inset-top))] pb-3"
      />
    </div>
  );
}