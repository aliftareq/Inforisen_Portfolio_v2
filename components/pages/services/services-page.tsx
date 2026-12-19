import { AiAvatarSection } from "@/components/shared/ai-avatar-section";
import { ContactSection } from "@/components/shared/contact-section";
import { TestimonialsSection } from "@/components/shared/testimonials-section";
import { Navbar } from "@/components/shared/navbar";
import { floatingNavbarChromeClassName } from "@/lib/floating-navbar-chrome";

import { ServicesBenefitsSection } from "./services-benefits-section";
import { ServicesCardsSection } from "./services-cards-section";
import { ServicesHeroSection } from "./services-hero-section";
import { ServicesProjectsSection } from "./services-projects-section";
import { ServicesWhyChooseSection } from "./services-why-choose-section";

export function ServicesPage() {
  return (
    <div className="grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col bg-white">
        <ServicesHeroSection />
        <ServicesCardsSection />
        <ServicesWhyChooseSection />
        <ServicesProjectsSection />
        <ServicesBenefitsSection />
        <TestimonialsSection />
        <ContactSection />
        <AiAvatarSection />
      </div>
      <Navbar floating className={floatingNavbarChromeClassName} />
    </div>
  );
}