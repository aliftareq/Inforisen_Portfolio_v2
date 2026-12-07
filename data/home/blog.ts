import { homeBlogPostPreviews } from "@/data/blog/posts";
import type { BlogData } from "@/types/home/blog";

const assetBase = "/images/pages/home/blog";

export const blogData: BlogData = {
  header: {
    index: "0011",
    title: "Blog",
    tag: "#Insights & Ideas",
  },
  headline: {
    lineOne: "Explore Our Latest Articles",
    accent: "& Insights",
  },
  description:
    "Explore the latest insights, trends, and expert perspectives on software development, SaaS, AI, and emerging technologies.",
  exploreCta: {
    label: "Explore all blogs",
    href: "/blog",
  },
  posts: homeBlogPostPreviews,
  assets: {
    sectionLine: `${assetBase}/section-line.svg`,
    ctaArrow: `${assetBase}/cta-arrow.svg`,
    ctaButtonBg: `${assetBase}/cta-button-bg.svg`,
  },
};