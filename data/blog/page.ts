import { blogListingPosts } from "@/data/blog/posts";
import type { BlogPageData } from "@/types/blog/page";

const heroBase = "/images/pages/about/hero";
const blogAssetBase = "/images/pages/blog";

export const blogPageData: BlogPageData = {
  hero: {
    breadcrumb: { homeHref: "/", currentLabel: "Blogs" },
    headline: {
      prefix: "Discover What's Next on",
      accentPart: "Our Tech Blog",
    },
    description:
      "Explore fresh insights, industry trends, and expert perspectives on software development, AI, SaaS, and the latest innovations in technology.",
    search: {
      placeholder: "Search Blogs here...",
      submitLabel: "Search blogs",
    },
    assets: {
      skyEllipses: `${heroBase}/sky-ellipses.svg`,
      heroBackground: `${heroBase}/hero-scene.png`,
      breadcrumbArrow: `${heroBase}/breadcrumb-arrow.svg`,
      searchIcon: `${blogAssetBase}/search-icon.svg`,
    },
  },
  categories: Array.from({ length: 9 }, (_, index) => ({
    id: `category-${index + 1}`,
    label: "Category",
  })),
  posts: blogListingPosts,
};