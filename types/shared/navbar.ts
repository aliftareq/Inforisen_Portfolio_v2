export type NavbarLink = {
  label: string;
  href: string;
};

export type NavbarLogo = {
  href: string;
  markSrc: string;
  wordmarkSrc: string;
  alt: string;
};

export type NavbarCta = {
  label: string;
  href: string;
  iconSrc: string;
};

export type NavbarVariant = "default" | "overlay";

export type NavbarData = {
  logo: NavbarLogo;
  links: NavbarLink[];
  cta: NavbarCta;
};
