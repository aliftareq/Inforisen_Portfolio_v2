import type { ProjectsPageData } from "@/types/projects/page";

const heroBase = "/images/pages/projects/hero";
const sharedHeroBase = "/images/pages/services/hero";
const cardsBase = "/images/pages/projects/cards";
const servicesCardsBase = "/images/pages/services/cards";

const defaultDescription =
  "We specialize in custom software development, SaaS platforms, UI/UX design.";

const webDescription =
  "Our team builds responsive websites and e-commerce solutions tailored to your needs.";

const marketingDescription =
  "We offer comprehensive digital marketing services including SEO, SEM, and social media management.";

export const projectsPageData: ProjectsPageData = {
  hero: {
    breadcrumb: { homeHref: "/", currentLabel: "Projects" },
    headline: {
      prefix: "Explore Our Latest Projects &",
      accentPart: "Creative Work",
    },
    description:
      "Discover how we transform ideas into innovative software, SaaS platforms, and AI-powered solutions that make a real impact.",
    assets: {
      skyEllipses: `${heroBase}/sky-ellipses.svg`,
      heroPattern: `${heroBase}/hero-pattern.png`,
      cloud: `${heroBase}/cloud.png`,
      breadcrumbArrow: `${sharedHeroBase}/breadcrumb-arrow.svg`,
    },
  },
  listing: {
    categories: [
      { id: "all", label: "All Projects" },
      { id: "smm", label: "SMM" },
      { id: "real-estate", label: "Real State" },
      { id: "travel", label: "Travel" },
      { id: "logistics", label: "Logistics" },
      { id: "education", label: "Education" },
      { id: "healthcare", label: "Healthcare" },
      { id: "restaurant", label: "Restaurant" },
      { id: "law-firm", label: "Law Firm" },
      { id: "buying-house", label: "Buying House" },
      { id: "automobile", label: "Automobile" },
      { id: "saas", label: "SaaS" },
      { id: "ecommerce", label: "E-commerce" },
    ],
    items: [
      {
        id: "ui-ux-1",
        serviceLabel: "Service 001",
        title: "UI/UX Design",
        description: defaultDescription,
        href: "/contact",
        categoryIds: ["saas", "ecommerce"],
      },
      {
        id: "ui-ux-2",
        serviceLabel: "Service 001",
        title: "UI/UX Design",
        description: defaultDescription,
        href: "/contact",
        categoryIds: ["education", "healthcare"],
      },
      {
        id: "web-dev-1",
        serviceLabel: "Service 002",
        title: "Web Development",
        description: webDescription,
        href: "/contact",
        categoryIds: ["real-estate", "travel"],
      },
      {
        id: "web-dev-2",
        serviceLabel: "Service 002",
        title: "Web Development",
        description: webDescription,
        href: "/contact",
        categoryIds: ["logistics", "buying-house"],
      },
      {
        id: "digital-marketing-1",
        serviceLabel: "Service 003",
        title: "Digital Marketing",
        description: marketingDescription,
        href: "/contact",
        categoryIds: ["smm", "restaurant"],
      },
      {
        id: "digital-marketing-2",
        serviceLabel: "Service 003",
        title: "Digital Marketing",
        description: marketingDescription,
        href: "/contact",
        categoryIds: ["automobile", "law-firm"],
      },
      {
        id: "digital-marketing-3",
        serviceLabel: "Service 003",
        title: "Digital Marketing",
        description: marketingDescription,
        href: "/contact",
        categoryIds: ["healthcare", "saas"],
      },
      {
        id: "digital-marketing-4",
        serviceLabel: "Service 003",
        title: "Digital Marketing",
        description: marketingDescription,
        href: "/contact",
        categoryIds: ["ecommerce", "travel"],
      },
      {
        id: "digital-marketing-5",
        serviceLabel: "Service 003",
        title: "Digital Marketing",
        description: marketingDescription,
        href: "/contact",
        categoryIds: ["real-estate", "smm"],
      },
      {
        id: "digital-marketing-6",
        serviceLabel: "Service 003",
        title: "Digital Marketing",
        description: marketingDescription,
        href: "/contact",
        categoryIds: ["logistics", "education"],
      },
    ],
    assets: {
      serviceBadge: `${servicesCardsBase}/service-badge.svg`,
      linkArrowWhite: `${servicesCardsBase}/card-link-arrow-white.svg`,
      previewImage: `${cardsBase}/project-preview.png`,
    },
  },
};