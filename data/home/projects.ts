import type { ProjectsData } from "@/types/home/projects";

const assetBase = "/images/pages/home/projects";

export const projectsData: ProjectsData = {
  header: {
    index: "003",
    title: "Our Recent Projects",
    tag: "#Technology & AI",
  },
  backgroundHeading: "RECENT WORKS",
  cta: {
    label: "View Projects",
    href: "/projects",
  },
  scrollHint: "Keep Scrolling",
  heroCubeFaces: [
    `${assetBase}/hero-photo.png`,
    `${assetBase}/hero-photo-2.png`,
    `${assetBase}/hero-photo-3.png`,
    `${assetBase}/hero-photo-4.png`,
  ],
  assets: {
    heroPhoto: `${assetBase}/hero-photo.png`,
    sectionLine: `${assetBase}/section-line.svg`,
    ctaArrow: `${assetBase}/cta-arrow.svg`,
    ctaButtonBg: `${assetBase}/cta-button-bg.svg`,
    scrollMouse: `${assetBase}/scroll-mouse.svg`,
  },
};