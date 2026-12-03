export type WhyChooseUsSectionHeader = {
  index: string;
  title: string;
  tag: string;
};

export type WhyChooseUsData = {
  header: WhyChooseUsSectionHeader;
  headline: {
    lineOne: string;
    lineTwoPrefix: string;
    accent: string;
  };
  description: string;
  cta: {
    label: string;
    href: string;
  };
  assets: {
    sectionLine: string;
    ctaArrow: string;
    ctaButtonBg: string;
    cardLiveSupport: string;
    cardTeamGlobe: string;
    cardTechStack: string;
    cardTechStackOrbit: string;
    cardAiAssistant: string;
  };
};