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
};

export type NavbarVariant = "default" | "overlay";

export type NavbarData = {
  logo: NavbarLogo;
  links: NavbarLink[];
  cta: NavbarCta;
};

export type BottomNavbarLink = {
  label: string;
  href: string;
};

export type BottomNavbarSocial = {
  label: string;
  href: string;
  iconSrc: string;
  iconWidth: number;
  iconHeight: number;
};

export type BottomNavbarWhatsApp = {
  label: string;
  display: string;
  href: string;
};

export type BottomNavbarServicesMenu = {
  items: NavbarLink[];
  allServices: NavbarLink;
};

export type BottomNavbarData = {
  projects: BottomNavbarLink;
  cta: NavbarCta;
  /** Row with arrow (opens services submenu), not duplicated in menuLinks */
  servicesRow: NavbarLink;
  menuLinks: NavbarLink[];
  servicesMenu: BottomNavbarServicesMenu;
  socials: BottomNavbarSocial[];
  whatsapp: BottomNavbarWhatsApp;
};