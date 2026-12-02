import type { ServicesData } from "@/types/home/services";

const assetBase = "/images/pages/home/services";

export const servicesData: ServicesData = {
  header: {
    index: "004",
    title: "Services",
    tag: "#Digital Solutions",
  },
  headline: {
    lineOne: "Digital Services Built for",
    accent: "Your Business.",
  },
  description:
    "From custom software and SaaS development to AI-powered solutions, we deliver innovative digital services that help businesses grow and scale.",
  featured: {
    position: 1,
    total: 3,
    title: "Full Stack Development",
    description:
      "We specialize in custom software development, SaaS platforms, UI/UX design,",
    tags: ["Blog Writing", "Blog Writing", "Blog Writing"],
    cta: {
      label: "View Details",
      href: "/services",
    },
  },
  marquee: {
    phrase: "Got an Idea",
    repeatCount: 4,
  },
  exploreCta: {
    label: "Explore all services",
    href: "/services",
  },
  assets: {
    sectionLine: `${assetBase}/section-line.svg`,
    ideaSparkle: `${assetBase}/idea-sparkle.png`,
    marqueeDot: `${assetBase}/marquee-dot.svg`,
    featuredCtaArrow: `${assetBase}/cta-arrow-light.svg`,
    featuredCtaButtonBg: `${assetBase}/cta-button-bg-light.svg`,
    exploreCtaArrow: `${assetBase}/explore-cta-arrow.svg`,
    exploreCtaButtonBg: `${assetBase}/explore-cta-button-bg.svg`,
  },
};