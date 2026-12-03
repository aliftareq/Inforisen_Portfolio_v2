import type { HumanXAiData } from "@/types/home/human-x-ai";

const assetBase = "/images/pages/home/human-x-ai";
const tools = `${assetBase}/tools`;

export const HUMAN_X_AI_STRIP_BASE = 914;
export const HUMAN_X_AI_STRIP_MOBILE_BASE = 600;
export const HUMAN_X_AI_STRIP_MOBILE_OFFSET_X = 157;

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
  explore: {
    title: "Explore & Plan",
    body: "We understand your goals, explore ideas, and create a clear strategy for your digital project.",
    pills: [
      {
        id: "claude",
        label: "Claude",
        iconSrc: `${tools}/claude.png`,
      },
      {
        id: "chatgpt",
        label: "Chatgpt",
        iconSrc: `${tools}/chatgpt.png`,
        iconBgSrc: `${tools}/chatgpt-bg.svg`,
      },
      {
        id: "miro",
        label: "Miro",
        iconSrc: `${tools}/miro.png`,
        iconBgSrc: `${tools}/miro-bg.svg`,
      },
    ],
  },
  timeline: {
    stepLabel: "STEP 001",
  },
  assets: {
    sectionLine: `${assetBase}/section-line.svg`,
    toolsStrip: `${assetBase}/tools-strip.png`,
    explorePlanCard: `${assetBase}/explore-plan-card.png`,
    stepTimeline: `${assetBase}/step-timeline.png`,
    hubChrome: `${tools}/hub-chrome.png`,
    hubDisc: `${tools}/hub-disc.svg`,
    hubMark: `${tools}/hub-mark.png`,
    exploreGradient: `${tools}/explore-gradient.png`,
  },
  strip: {
    leftLane: [
      { id: "n8n", name: "n8n", iconSrc: `${tools}/n8n.png`, iconBgSrc: `${tools}/n8n-bg.svg` },
      { id: "gemini", name: "Gemini", iconSrc: `${tools}/gemini.png`, iconBgSrc: `${tools}/tile-bg.svg` },
      { id: "vercel", name: "Vercel", iconSrc: `${tools}/vercel.png`, iconBgSrc: `${tools}/tile-bg-alt.svg` },
      { id: "cursor", name: "Cursor", iconSrc: `${tools}/cursor.png`, iconBgSrc: `${tools}/tile-bg.svg` },
      { id: "relume", name: "Relume", iconSrc: `${tools}/relume.png`, iconBgSrc: `${tools}/relume-bg.svg` },
    ],
    rightLane: [
      { id: "figma", name: "Figma", iconSrc: `${tools}/figma.png`, iconBgSrc: `${tools}/tile-bg.svg` },
      { id: "miro", name: "Miro", iconSrc: `${tools}/miro.png`, iconBgSrc: `${tools}/miro-bg.svg` },
      { id: "purple", name: "Purple", iconSrc: `${tools}/purple.png`, iconBgSrc: `${tools}/tile-bg.svg` },
      { id: "midjourney", name: "Midjourney", iconSrc: `${tools}/midjourney.png`, iconBgSrc: `${tools}/tile-bg-alt.svg` },
      { id: "chatgpt", name: "ChatGPT", iconSrc: `${tools}/chatgpt.png`, iconBgSrc: `${tools}/chatgpt-bg.svg` },
    ],
    staticLeftX: [296, 222, 148, 74, 0],
    staticRightX: [552, 626, 700, 774, 848],
    staticLeftOpacity: [1, 1, 1, 0.7, 0.25],
    staticRightOpacity: [1, 1, 1, 0.7, 0.25],
  },
};