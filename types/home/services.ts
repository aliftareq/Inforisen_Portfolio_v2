export type ServicesSectionHeader = {
  index: string;
  title: string;
  tag: string;
};

export type ServiceItem = {
  position: number;
  total: number;
  title: string;
  description: string;
  tags: string[];
  previewImageSrc: string;
  cta: {
    label: string;
    href: string;
  };
};

export type ServicesData = {
  header: ServicesSectionHeader;
  headline: {
    lineOne: string;
    accent: string;
  };
  description: string;
  featured: ServiceItem;
  featuredServices: ServiceItem[];
  marquee: {
    phrase: string;
    repeatCount: number;
  };
  exploreCta: {
    label: string;
    href: string;
  };
  assets: {
    sectionLine: string;
    ideaSparkle: string;
    marqueeDot: string;
    featuredCtaArrow: string;
    featuredCtaButtonBg: string;
    exploreCtaArrow: string;
    exploreCtaButtonBg: string;
  };
};