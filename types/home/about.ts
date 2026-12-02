export type AboutSectionHeader = {
  index: string;
  title: string;
  tag: string;
};

export type AboutFloatingBadge = {
  label: string;
  href: string;
  backgroundColor: string;
  rotationDeg: number;
};

export type AboutStat = {
  value: string;
  label: string;
};

export type AboutData = {
  header: AboutSectionHeader;
  description: {
    primary: string;
    secondary: string;
  };
  floatingBadges: AboutFloatingBadge[];
  cta: {
    label: string;
    href: string;
  };
  stats: {
    left: AboutStat[];
    right: AboutStat[];
  };
  assets: {
    teamVideo: string;
    teamPhoto: string;
    sectionLine: string;
    ctaArrow: string;
    ctaButtonBg: string;
  };
};