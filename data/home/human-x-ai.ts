import type { HumanXAiData } from "@/types/home/human-x-ai";

const assetBase = "/images/pages/home/human-x-ai";

export const humanXAiData: HumanXAiData = {
  header: {
    index: "007",
    title: "Human Expertise × AI Innovation",
    tag: "#AI Innovation",
  },
  headline: {
    lineOne: "Where Human Ideas Meet",
    accentLineOne: "Intelligent",
    accentLineTwo: "Technology.",
  },
  description:
    "We combine human creativity, AI-powered tools, and technical expertise to build smarter digital experiences and innovative software solutions.",
  assets: {
    sectionLine: `${assetBase}/section-line.svg`,
    toolsStrip: `${assetBase}/tools-strip.png`,
    explorePlanCard: `${assetBase}/explore-plan-card.png`,
    stepTimeline: `${assetBase}/step-timeline.png`,
  },
};