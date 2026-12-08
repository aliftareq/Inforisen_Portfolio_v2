import type { SplitCtaVariant } from "@/lib/split-cta-presets";
import type { SectionMetaHeader } from "@/types/shared/section-meta";

export type CareersHighlight = {
  id: string;
  label: string;
  iconSrc: string;
};

export type CareersJob = {
  id: string;
  category: string;
  title: string;
  meta: string;
  href?: string;
  comingSoon?: boolean;
};

export type CareersBenefit = {
  id: string;
  index: string;
  title: string;
  description: string;
};

export type CareersPageData = {
  hero: {
    breadcrumb: { homeHref: string; currentLabel: string };
    headline: { prefix: string; accentPart: string };
    assets: {
      skyEllipses: string;
      heroBackground: string;
      breadcrumbArrow: string;
      bannerVideo: string;
    };
  };
  highlights: CareersHighlight[];
  openings: {
    header: SectionMetaHeader;
    headline: { lineOne: string; accent: string };
    description: string;
    megaphoneSrc: string;
    sectionLine: string;
    cta: { label: string; variant: SplitCtaVariant };
    jobs: CareersJob[];
  };
  benefits: {
    header: SectionMetaHeader;
    headline: { lineOne: string; accent: string };
    cta: { label: string; href: string; variant: SplitCtaVariant };
    items: CareersBenefit[];
  };
  gallery: {
    wideSrc: string;
    narrowSrc: string;
  };
};
