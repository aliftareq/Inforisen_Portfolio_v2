import { FaqSection } from "@/components/pages/homepage/faq-section";
import { AiAvatarSection } from "@/components/shared/ai-avatar-section";
import { Navbar } from "@/components/shared/navbar";
import { floatingNavbarChromeClassName } from "@/lib/floating-navbar-chrome";
import "@/styles/contact-page.css";

import { ContactHeroSection } from "./contact-hero-section";
import { ContactMapSection } from "./contact-map-section";

export function ContactPage() {
  return (
    <div className="grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col overflow-x-clip bg-white max-md:overflow-x-clip md:overflow-x-visible">
        <ContactHeroSection />
        <ContactMapSection />
        <FaqSection />
        <AiAvatarSection />
      </div>
      <Navbar floating className={floatingNavbarChromeClassName} />
    </div>
  );
}