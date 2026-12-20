import dynamic from "next/dynamic";
import { Suspense } from "react";

import { AboutSection } from "@/components/pages/homepage/about-section";
import { BrandSection } from "@/components/pages/homepage/brand-section";
import { HeroSection } from "@/components/pages/homepage/hero-section";
import { BottomNavbar } from "@/components/shared/bottom-navbar";
import { Navbar } from "@/components/shared/navbar";
import { floatingBottomNavbarChromeClassName } from "@/lib/floating-bottom-navbar-chrome";
import { floatingNavbarChromeClassName } from "@/lib/floating-navbar-chrome";

function sectionLoading(minHeight: string) {
  return (
    <div aria-hidden className="w-full shrink-0 bg-transparent" style={{ minHeight }} />
  );
}

const ProjectsSection = dynamic(
  () =>
    import("@/components/pages/homepage/projects-section").then(
      (mod) => mod.ProjectsSection,
    ),
  { loading: () => sectionLoading("80vh") },
);

const ServicesSection = dynamic(
  () =>
    import("@/components/pages/homepage/services-section").then(
      (mod) => mod.ServicesSection,
    ),
  { loading: () => sectionLoading("60vh") },
);

const WhyChooseUsSection = dynamic(
  () =>
    import("@/components/pages/homepage/why-choose-us-section").then(
      (mod) => mod.WhyChooseUsSection,
    ),
  { loading: () => sectionLoading("50vh") },
);

const IdeasToShapeSection = dynamic(
  () =>
    import("@/components/pages/homepage/ideas-to-shape-section").then(
      (mod) => mod.IdeasToShapeSection,
    ),
  { loading: () => sectionLoading("40vh") },
);

const HumanXAiSection = dynamic(
  () =>
    import("@/components/pages/homepage/human-x-ai-section").then(
      (mod) => mod.HumanXAiSection,
    ),
  { loading: () => sectionLoading("50vh") },
);

const TestimonialsSection = dynamic(
  () =>
    import("@/components/shared/testimonials-section").then(
      (mod) => mod.TestimonialsSection,
    ),
  { loading: () => sectionLoading("45vh") },
);

const FaqSection = dynamic(
  () =>
    import("@/components/pages/homepage/faq-section").then(
      (mod) => mod.FaqSection,
    ),
  { loading: () => sectionLoading("40vh") },
);

const ContactSection = dynamic(
  () =>
    import("@/components/shared/contact-section").then(
      (mod) => mod.ContactSection,
    ),
  { loading: () => sectionLoading("55vh") },
);

const BlogSection = dynamic(
  () =>
    import("@/components/pages/homepage/blog-section").then(
      (mod) => mod.BlogSection,
    ),
  { loading: () => sectionLoading("40vh") },
);

const AiAvatarSection = dynamic(
  () =>
    import("@/components/shared/ai-avatar-section").then(
      (mod) => mod.AiAvatarSection,
    ),
  { loading: () => sectionLoading("50vh") },
);

export default function Home() {
  return (
    <div className="grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col">
        <HeroSection />
        <BrandSection />
        <AboutSection />
        <Suspense fallback={sectionLoading("80vh")}>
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
        </Suspense>
      </div>
      <Navbar
        floating
        variant="overlay"
        entranceMotion
        className={floatingNavbarChromeClassName}
      />
      <BottomNavbar
        revealAfterHero
        entranceMotion
        className={floatingBottomNavbarChromeClassName}
      />
    </div>
  );
}