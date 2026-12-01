import type { HeroData } from "@/types/home/hero";

export const heroData: HeroData = {
  assets: {
    backgroundPrimary: "/images/home/hero-bg-primary.png",
    backgroundOverlay: "/images/home/hero-bg-overlay.png",
    bottomGlow: "/images/home/hero-bottom-glow.svg",
    featureCardShape: "/images/home/feature-card-shape.svg",
    ctaArrow: "/images/home/cta-arrow.svg",
    ctaButtonBackground: "/images/home/cta-button-bg.svg",
    starIcon: "/images/home/icon-star.svg",
    robot: "/images/home/hero-robot.png",
  },
  avatars: [
    { src: "/images/home/avatar-1.png", alt: "Client avatar" },
    { src: "/images/home/avatar-2.png", alt: "Client avatar" },
    { src: "/images/home/avatar-3.png", alt: "Client avatar" },
    { src: "/images/home/avatar-2.png", alt: "Client avatar" },
  ],
  rating: {
    scoreLabel: "4.8 (25k+)",
    trustLabel: "Trusted by Clients",
  },
  headline: {
    lineOne: "Custom Software Development",
    ampersand: "&",
    scriptLead: "SaaS",
    scriptTail: "Solutions",
  },
  description:
    "We help startups and businesses accelerate growth, streamline operations, and scale faster with custom software, SaaS platforms, and AI-powered solutions.",
  cta: {
    label: "Let’s work together",
    href: "/contact",
  },
  vision: {
    leftText: "VISI",
    rightText: "N",
  },
  featureCards: [
    {
      id: "ai-agents",
      title: "Intelligent AI Agents",
      description: "AI agents that simplify tasks and assist users.",
      iconSrc: "/images/home/feature-ai-agents.png",
      align: "left",
    },
    {
      id: "ai-automation",
      title: "Smart AI Automation",
      description: "Automate tasks and improve workflow efficiency.",
      iconSrc: "/images/home/feature-ai-automation.png",
      align: "right",
    },
  ],
};