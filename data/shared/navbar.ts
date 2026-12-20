import type { BottomNavbarData, NavbarData } from "@/types/shared/navbar";

/** Exact paths that should not render the floating bottom bar. */
export const HIDDEN_ROUTES: readonly string[] = [];

/** Path prefixes that should not render the floating bottom bar. */
export const HIDDEN_ROUTE_PREFIXES: readonly string[] = [
  "/admin",
  "/studio",
  "/login",
];

export function isBottomNavHiddenRoute(pathname: string) {
  if (HIDDEN_ROUTES.includes(pathname)) return true;
  return HIDDEN_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export const bottomNavbarData: BottomNavbarData = {
  projects: {
    label: "Projects",
    href: "/projects",
  },
  cta: {
    label: "Book a Call",
    href: "/contact",
  },
  servicesRow: {
    label: "Services",
    href: "/services",
  },
  menuLinks: [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about" },
    { label: "Contact us", href: "/contact" },
    { label: "Career", href: "/careers" },
    { label: "Blogs", href: "/blog" },
  ],
  servicesMenu: {
    items: [
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "Full Stack Development", href: "/services/full-stack-development" },
      { label: "Web Design", href: "/services/website-design" },
      { label: "SaaS Design", href: "/services/saas-design" },
      { label: "Logo and Branding", href: "/services/logo-design" },
    ],
    allServices: { label: "All Services", href: "/services" },
  },
  socials: [
    {
      label: "Dribbble",
      href: "https://dribbble.com",
      iconSrc: "/images/shared/footer/social-dribbble.svg",
      iconWidth: 17.5,
      iconHeight: 17.5,
    },
    {
      label: "Behance",
      href: "https://behance.net",
      iconSrc: "/images/shared/bottom-navbar/social-behance.png",
      iconWidth: 19,
      iconHeight: 20,
    },
    {
      label: "Instagram",
      href: "https://instagram.com",
      iconSrc: "/images/shared/footer/social-instagram.svg",
      iconWidth: 20,
      iconHeight: 20,
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      iconSrc: "/images/shared/footer/social-linkedin.svg",
      iconWidth: 20,
      iconHeight: 20,
    },
    {
      label: "Facebook",
      href: "https://facebook.com",
      iconSrc: "/images/shared/footer/social-facebook.svg",
      iconWidth: 14.5,
      iconHeight: 14.5,
    },
  ],
  whatsapp: {
    label: "Whatsapp",
    display: "(+880)1888529816",
    href: "tel:+8801888529816",
  },
};

export const navbarData: NavbarData = {
  logo: {
    href: "/",
    markSrc: "/images/shared/logo-mark.png",
    wordmarkSrc: "/images/shared/logo-wordmark.svg",
    alt: "Inforisen",
  },
  links: [],
  cta: {
    label: "Start a project",
    href: "/contact",
  },
};
