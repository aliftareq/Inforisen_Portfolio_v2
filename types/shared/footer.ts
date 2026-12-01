export type FooterLink = {
  label: string;
  href: string;
};

export type FooterIconLink = {
  label: string;
  href: string;
  iconSrc: string;
  imageClassName?: string;
};

export type FooterContactItem = {
  label: string;
  href: string;
  iconSrc: string;
};

export type FooterCta = {
  headingLine1: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  buttonLabel: string;
  href: string;
  iconSrc: string;
};

export type FooterLegal = {
  copyrightPrefix: string;
  brandName: string;
  copyrightSuffix: string;
  links: FooterLink[];
};

export type FooterData = {
  assets: {
    backgroundSrc: string;
    logoMarkSrc: string;
    logoWordmarkSrc: string;
    watermarkSrc: string;
    scrollTopArrowSrc: string;
    scrollTopDotSrc: string;
  };
  logo: {
    href: string;
    alt: string;
    description: string;
  };
  aiDiscovery: {
    title: string;
    items: FooterIconLink[];
  };
  services: {
    title: string;
    columns: FooterLink[][];
  };
  quickLinks: {
    title: string;
    links: FooterLink[];
  };
  contact: {
    title: string;
    items: FooterContactItem[];
  };
  social: {
    title: string;
    items: FooterIconLink[];
  };
  cta: FooterCta;
  legal: FooterLegal;
};