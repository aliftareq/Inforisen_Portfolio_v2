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
  assets: {
    heroPhoto: `${assetBase}/hero-photo.png`,
    sectionLine: `${assetBase}/section-line.svg`,
    ctaArrow: `${assetBase}/cta-arrow.svg`,
    ctaButtonBg: `${assetBase}/cta-button-bg.svg`,
    scrollMouse: `${assetBase}/scroll-mouse.svg`,
  },
};