export type HeroAssetPaths = {
  backgroundPrimary: string;
  backgroundOverlay: string;
  bottomGlow: string;
  featureCardShape: string;
  ctaArrow: string;
  ctaButtonBackground: string;
  starIcon: string;
  robot: string;
};

export type HeroAvatar = {
  src: string;
  alt: string;
};

export type HeroRating = {
  scoreLabel: string;
  trustLabel: string;
};

export type HeroHeadline = {
  lineOne: string;
  ampersand: string;
  scriptLead: string;
  scriptTail: string;
};

export type HeroCta = {
  label: string;
  href: string;
};

export type HeroFeatureCard = {
  id: string;
  title: string;
  description: string;
  iconSrc: string;
  align: "left" | "right";
};

export type HeroVision = {
  leftText: string;
  rightText: string;
};

export type HeroData = {
  assets: HeroAssetPaths;
  avatars: HeroAvatar[];
  rating: HeroRating;
  headline: HeroHeadline;
  description: string;
  cta: HeroCta;
  vision: HeroVision;
  featureCards: HeroFeatureCard[];
};