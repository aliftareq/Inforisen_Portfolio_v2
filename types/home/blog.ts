export type BlogSectionHeader = {
  index: string;
  title: string;
  tag: string;
};

export type BlogPostPreview = {
  id: string;
  slug: string;
  title: string;
  authorName: string;
  authorRole: string;
  publishedAt: string;
  coverSrc: string;
  authorAvatarSrc: string;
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