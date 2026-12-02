export type FaqSectionHeader = {
  index: string;
  title: string;
  tag: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type FaqCta = {
  statusLabel: string;
  title: string;
  teamLabel: string;
  buttonLabel: string;
  href: string;
};

export type FaqData = {
  header: FaqSectionHeader;
  headline: {
    lineOne: string;
    accent: string;
  };
  description: string;
  cta: FaqCta;
  items: FaqItem[];
  assets: {
    sectionLine: string;
    ctaDeco: string;
    ctaArrow: string;
    ctaButtonBg: string;
    statusDot: string;
    teamAvatars: string;
    accordionChevron: string;
  };
};