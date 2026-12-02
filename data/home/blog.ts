import type { BlogData } from "@/types/home/blog";

const assetBase = "/images/pages/home/blog";

const sharedPost = {
  title: "Shaping the Future of Technology & Digital Innovation",
  authorName: "Seam RaHman",
  authorRole: "Author",
  publishedAt: "December 24, 2026",
  coverSrc: `${assetBase}/cover.png`,
  authorAvatarSrc: `${assetBase}/author-avatar.png`,
};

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
  posts: [
    {
      id: "tech-innovation-1",
      slug: "shaping-the-future-of-technology",
      ...sharedPost,
    },
    {
      id: "tech-innovation-2",
      slug: "shaping-the-future-of-technology-2",
      ...sharedPost,
    },
  ],
  assets: {
    sectionLine: `${assetBase}/section-line.svg`,
    ctaArrow: `${assetBase}/cta-arrow.svg`,
    ctaButtonBg: `${assetBase}/cta-button-bg.svg`,
  },
};