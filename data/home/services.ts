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
    tags: ["SaaS Platforms", "Web & Mobile", "Custom APIs"],
    previewImageSrc: `${assetBase}/featured-cards/full-stack.jpg`,
    cta: {
      label: "View Details",
      href: "/services",
    },
  },
  featuredServices: [
    {
      position: 1,
      total: 3,
      title: "Full Stack Development",
      description:
        "We specialize in custom software development, SaaS platforms, UI/UX design,",
      tags: ["SaaS Platforms", "Web & Mobile", "Custom APIs"],
      previewImageSrc: `${assetBase}/featured-cards/full-stack.jpg`,
      cta: { label: "View Details", href: "/services" },
    },
    {
      position: 2,
      total: 3,
      title: "UI/UX & Product Design",
      description:
        "We craft intuitive interfaces and design systems that improve usability, consistency, and conversion across web and mobile.",
      tags: ["UI/UX Design", "Design Systems", "Prototyping"],
      previewImageSrc: `${assetBase}/featured-cards/ui-ux.jpg`,
      cta: { label: "View Details", href: "/services/ui-ux-design" },
    },
    {
      position: 3,
      total: 3,
      title: "AI-Powered Solutions",
      description:
        "We build AI chatbots, automation, and smart features integrated into your products to scale support and operations.",
      tags: ["AI Chatbot", "Automation", "MVP Development"],
      previewImageSrc: `${assetBase}/featured-cards/ai-solutions.jpg`,
      cta: { label: "View Details", href: "/services/ai-chatbot" },
    },
  ],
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