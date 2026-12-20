export type BlogTocItem = {
  id: string;
  label: string;
};

export type BlogArticleSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  /** `split` = wide + narrow placeholders; `full` = single wide block */
  mediaLayout?: "split" | "full";
};

export type BlogAiSummaryOption = {
  id: string;
  label: string;
  iconSrc: string;
  /** When set, shown instead of auto-generated summary from article body. */
  summary?: string;
  active?: boolean;
};

export type BlogArticleDetail = {
  slug: string;
  heroTitle: {
    prefix: string;
    accentPart: string;
  };
  authorName: string;
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
  featuredImageSrc: string;
  tableOfContents: BlogTocItem[];
  aiSummary: BlogAiSummaryOption[];
  sidebarCta: {
    titlePrefix: string;
    titleAccent: string;
    titleSuffix: string;
    description: string;
    href: string;
    label: string;
  };
  sections: BlogArticleSection[];
};