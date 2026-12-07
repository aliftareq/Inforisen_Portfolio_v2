import type { BlogPostPreview } from "@/types/blog/post";

export type BlogCategory = {
  id: string;
  label: string;
};

export type BlogPageData = {
  hero: {
    breadcrumb: { homeHref: string; currentLabel: string };
    headline: {
      prefix: string;
      accentPart: string;
    };
    description: string;
    search: {
      placeholder: string;
      submitLabel: string;
    };
    assets: {
      skyEllipses: string;
      heroBackground: string;
      breadcrumbArrow: string;
      searchIcon: string;
    };
  };
  categories: BlogCategory[];
  posts: BlogPostPreview[];
};