import type { AboutData } from "@/types/home/about";

const assetBase = "/images/pages/home/about";
const videoBase = "/videos/pages/home/about";

export const aboutData: AboutData = {
  header: {
    index: "002",
    title: "About Us",
    tag: "#Technology & AI",
  },
  /** Figma 26086:32183 → 25633:3136 */
  description: {
    primary:
      "At Inforisen, we combine software engineering, AI, and digital product design to build scalable SaaS platforms, ",
    secondary:
      "custom software, and intelligent solutions that simplify operations and drive business growth.",
  },
  floatingBadges: [
    {
      label: "See Our Work",
      href: "/portfolio",
      backgroundColor: "#e22c14",
      rotationDeg: 5.45,
    },
    {
      label: "See Our Work",
      href: "/portfolio",
      backgroundColor: "#8f33a9",
      rotationDeg: -4.17,
    },
  ],
  cta: {
    label: "Learn about more",
    href: "/about",
  },
  stats: {
    left: [
      { value: "40%", label: "Client satisfiction rate" },
      { value: "99%", label: "Client satisfiction rate" },
    ],
    right: [
      { value: "96%", label: "Client satisfiction rate" },
      { value: "8K%", label: "Client satisfiction rate" },
    ],
  },
  assets: {
    teamVideo: `${videoBase}/presenter-mustard-sweater-2048x1080.mp4`,
    teamPhoto: `${assetBase}/team-photo.png`,
    sectionLine: `${assetBase}/section-line.svg`,
    ctaArrow: `${assetBase}/cta-arrow.svg`,
    ctaButtonBg: `${assetBase}/cta-button-bg.svg`,
  },
};