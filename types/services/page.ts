import type { SectionMetaHeader } from "@/types/shared/section-meta";

export type ServicesHeroPill = {
  label: string;
  rotationDeg?: number;
  /** Horizontal offset from section center at 1920px design width */
  offsetX: number;
  /** Distance from top of hero at 920px Figma pill layout (scaled in UI to 882px hero) */
  topPx: number;
  /** Figma rotation wrapper (axis-aligned bbox), when `rotationDeg` is set */
  boxWidthPx?: number;
  boxHeightPx?: number;
};

export type ServicesHeroData = {
  breadcrumb: { homeHref: string; currentLabel: string };
  headline: {
    prefix: string;
    accentParts: string[];
  };
  description: string;
  cta: { label: string; href: string };
  pills: ServicesHeroPill[];
  assets: {
    skyEllipses: string;
    heroBackground: string;
    breadcrumbArrow: string;
    ctaArrow: string;
    ctaButtonBg: string;
  };
};

export type ServiceCardItem = {
  id: string;
  serviceLabel: string;
  title: string;
  description: string;
  href: string;
  imageReverse?: boolean;
  featured?: boolean;
  subItems: string[];
};

export type ServicesCardsData = {
  items: ServiceCardItem[];
  assets: {
    previewImage: string;
    serviceBadge: string;
    listArrow: string;
    listDivider: string;
    linkArrowWhite: string;
    linkArrowBlue: string;
  };
};

export type ServicesWhyChooseItem = {
  index: string;
  title: string;
  description: string;
};

export type ServicesWhyChooseData = {
  header: SectionMetaHeader;
  headline: { lineOne: string; accent: string };
  description: string;
  items: ServicesWhyChooseItem[];
  assets: {
    sectionLine: string;
    meetingImage: string;
    featureIcon: string;
  };
};

export type ServicesProjectListItem = {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  imageSrc: string;
};

export type ServicesProjectsData = {
  header: SectionMetaHeader;
  headline: { lineOne: string; accent: string };
  description: string;
  items: ServicesProjectListItem[];
  assets: {
    sectionLine: string;
    ctaArrow: string;
    ctaButtonBg: string;
  };
};

export type ServicesBenefitCard = {
  title: string;
  description: string;
  iconSrc: string;
  variant: "gradient" | "light";
};

export type ServicesBenefitsData = {
  header: SectionMetaHeader;
  headline: { lineOne: string; accent: string };
  description: string;
  cta: { label: string; href: string };
  cards: ServicesBenefitCard[];
  assets: {
    sectionLine: string;
    ctaArrow: string;
    ctaButtonBg: string;
  };
};

export type ServicesPageData = {
  hero: ServicesHeroData;
  cards: ServicesCardsData;
  whyChoose: ServicesWhyChooseData;
  projects: ServicesProjectsData;
  benefits: ServicesBenefitsData;
};