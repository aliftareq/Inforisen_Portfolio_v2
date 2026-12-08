import type { HeroData } from "@/types/home/hero";

export const heroData: HeroData = {
  assets: {
    backgroundImage: "/images/pages/home/hero/hero-background.jpg",
    bottomGlow: "/images/pages/home/hero/hero-bottom-glow.svg",
    featureCardShape: "/images/pages/home/hero/feature-card-shape.svg",
    ctaArrow: "/images/pages/home/hero/cta-arrow.svg",
    ctaButtonBackground: "/images/pages/home/hero/cta-button-bg.svg",
    starIcon: "/images/pages/home/hero/icon-star.svg",
    robot: "/images/pages/home/hero/hero-robot.png",
  },
  avatars: [
    { src: "/images/pages/home/hero/avatar-1.png", alt: "Client avatar" },
    { src: "/images/pages/home/hero/avatar-2.png", alt: "Client avatar" },
    { src: "/images/pages/home/hero/avatar-3.png", alt: "Client avatar" },
    { src: "/images/pages/home/hero/avatar-2.png", alt: "Client avatar" },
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
      iconSrc: "/images/pages/home/hero/feature-ai-agents.png",
      align: "left",
    },
    {
      id: "ai-automation",
      title: "Smart AI Automation",
      description: "Automate tasks and improve workflow efficiency.",
      iconSrc: "/images/pages/home/hero/feature-ai-automation.png",
      align: "right",
    },
  ],
};