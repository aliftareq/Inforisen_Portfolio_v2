import { FaqSection } from "@/components/pages/homepage/faq-section";
import { AiAvatarSection } from "@/components/shared/ai-avatar-section";
import { Navbar } from "@/components/shared/navbar";
import "@/styles/contact-page.css";

import { ContactHeroSection } from "./contact-hero-section";
import { ContactMapSection } from "./contact-map-section";

const navbarChromeClassName =
  "col-start-1 row-start-1 self-start !px-[max(1rem,calc((100%-1320px)/2))] sm:!px-[max(1.5rem,calc((100%-1320px)/2))] pt-[max(2.25rem,env(safe-area-inset-top))] pb-3";

export function ContactPage() {
  return (
    <div className="grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col overflow-x-clip bg-white">
        <ContactHeroSection />
        <ContactMapSection />
        <FaqSection />
        <AiAvatarSection />
      </div>
      <Navbar floating className={navbarChromeClassName} />
    </div>
  );
}