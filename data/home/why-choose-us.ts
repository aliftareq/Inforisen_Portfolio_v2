import type { WhyChooseUsData } from "@/types/home/why-choose-us";

const assetBase = "/images/pages/home/why-choose-us";

export const whyChooseUsData: WhyChooseUsData = {
  header: {
    index: "005",
    title: "WHY CHOOSE US",
    tag: "#Client Success",
  },
  headline: {
    lineOne: "Real Stories From",
    lineTwoPrefix: "Our ",
    accent: "Clients",
  },
  description:
    "We help startups and businesses accelerate growth, streamline operations, and scale faster with custom software, AI-powered platforms, and long-term product partnerships.",
  cta: {
    label: "Get the service",
    href: "/contact",
  },
  assets: {
    sectionLine: `${assetBase}/section-line.svg`,
    ctaArrow: `${assetBase}/cta-arrow.svg`,
    ctaButtonBg: `${assetBase}/cta-button-bg.svg`,
    cardLiveSupport: `${assetBase}/card-live-support.png`,
    cardTeamGlobe: `${assetBase}/card-team-globe.png`,
    cardTechStack: `${assetBase}/card-tech-stack.png`,
    cardTechStackOrbit: `${assetBase}/card-tech-stack-orbit.png`,
    cardAiAssistant: `${assetBase}/card-ai-assistant.png`,
  },
};