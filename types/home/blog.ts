import type { BlogPostPreview } from "@/types/blog/post";

export type BlogSectionHeader = {
  index: string;
  title: string;
  tag: string;
};

export type BlogData = {
  header: BlogSectionHeader;
  headline: {
    lineOne: string;
    accent: string;
  };
  description: string;
  exploreCta: {
    label: string;
    href: string;
  };
  posts: BlogPostPreview[];
  assets: {
    sectionLine: string;
    ctaArrow: string;
    ctaButtonBg: string;
  };
};

export type { BlogPostPreview };