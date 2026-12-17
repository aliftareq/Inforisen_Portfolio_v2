import type { SplitCtaVariant } from "@/lib/split-cta-presets";
import type { SectionMetaHeader } from "@/types/shared/section-meta";
import type { ServicesHeroData } from "@/types/services/page";

export type AboutStatCard = {
  id: string;
  value: string;
  label: string;
  index: string;
  background: string;
  heightClass: string;
  offsetClass?: string;
  thumbnailSrc?: string;
  /** Figma: (02) card pins value + label to the bottom; (01)/(03) keep value at top. */
  valuePlacement?: "top" | "bottom";
  /** Figma: (01)/(03) show index at card bottom; (02) keeps index at top. */
  indexPlacement?: "top" | "bottom";
};

export type AboutStoryTab = {
  id: string;
  label: string;
  heroImage: string;
};

export type AboutStoryCard = {
  title: string;
  body: string;
};

export type AboutWhyWorkFeature = {
  id: string;
  title: string;
  icon: string;
};

export type AboutHeroData = Omit<ServicesHeroData, "assets"> & {
  carousel: {
    wideSrc: string;
    narrowSrc: string;
  };
  assets: ServicesHeroData["assets"] & {
    skyEllipses: string;
    heroBackground: string;
  };
};

export type AboutPageData = {
  hero: AboutHeroData;
  teamIntro: {
    statementPrimary: string;
    statementSecondary: string;
    cta: { label: string; href: string };
    stats: AboutStatCard[];
    assets: {
      ctaArrow: string;
      ctaButtonBg: string;
    };
  };
  story: {
    header: SectionMetaHeader;
    headline: { lineOne: string; accent: string };
    cta: { label: string; href: string };
    tabs: AboutStoryTab[];
    cards: AboutStoryCard[];
    assets: {
      sectionLine: string;
      ctaArrow: string;
      ctaButtonBg: string;
    };
  };
  mission: {
    header: SectionMetaHeader;
    headline: { prefix: string; accent: string };
    description: string;
    cta: { label: string; href: string; variant: SplitCtaVariant };
    wordmark: { before: string; after: string; photoSrc: string };
    gallery: {
      tallSrc: string;
      shortCoverSrc: string;
      shortOverlaySrc: string;
    };
    assets: {
      sectionLine: string;
    };
  };
  whyWork: {
    header: SectionMetaHeader;
    headline: { lineOne: string; accent: string };
    description: string;
    cta: { label: string; href: string };
    features: AboutWhyWorkFeature[];
    assets: {
      sectionLine: string;
      meetingImage: string;
      ctaArrow: string;
      ctaButtonBg: string;
    };
  };
};