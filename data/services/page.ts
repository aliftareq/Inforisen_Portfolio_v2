import type { ServicesPageData } from "@/types/services/page";

import {
  defaultServiceDescription,
  defaultServiceSubItems,
} from "./shared";

const heroBase = "/images/pages/services/hero";
const cardsBase = "/images/pages/services/cards";
const whyBase = "/images/pages/services/why-choose";
const benefitsBase = "/images/pages/services/benefits";
const projectsBase = "/images/pages/home/projects";

export const servicesPageData: ServicesPageData = {
  hero: {
    breadcrumb: { homeHref: "/", currentLabel: "Services" },
    headline: {
      prefix: "Explore Our Services &",
      accentParts: ["Digital", "Expertise"],
    },
    description:
      "From custom software and SaaS development to AI solutions and UI/UX design, we build innovative digital experiences that help businesses grow and succeed.",
    cta: { label: "View Our Work", href: "/projects" },
    pills: [
      { label: "Branding & Identity", offsetX: 3.78, topPx: 606 },
      {
        label: "Digital Strategy",
        rotationDeg: -10,
        offsetX: 4.78,
        topPx: 667.05,
        boxWidthPx: 193.536,
        boxHeightPx: 85.652,
      },
      {
        label: "Product Design",
        rotationDeg: 2,
        offsetX: -203.73,
        topPx: 684.54,
        boxWidthPx: 187.771,
        boxHeightPx: 60.458,
      },
      { label: "Visual Design", offsetX: 204.28, topPx: 659 },
      { label: "Interaction Design", offsetX: -226.72, topPx: 753 },
      {
        label: "Creative Direction",
        rotationDeg: 5,
        offsetX: 5.78,
        topPx: 758.34,
        boxWidthPx: 211.915,
        boxHeightPx: 71.923,
      },
      {
        label: "Web Development",
        rotationDeg: 15,
        offsetX: 206.28,
        topPx: 716.55,
        boxWidthPx: 216.821,
        boxHeightPx: 106.512,
      },
      {
        label: "UI/UX Design",
        rotationDeg: -12,
        offsetX: -414.71,
        topPx: 808,
        boxWidthPx: 174.578,
        boxHeightPx: 87.541,
      },
      {
        label: "Content Strategy",
        rotationDeg: -5,
        offsetX: -211.72,
        topPx: 812.65,
        boxWidthPx: 204.942,
        boxHeightPx: 71.313,
      },
      {
        label: "Graphic Design",
        rotationDeg: 5,
        offsetX: 217.28,
        topPx: 817.48,
        boxWidthPx: 189.002,
        boxHeightPx: 69.918,
      },
      { label: "Marketing & SEO", offsetX: 5.78, topPx: 842 },
      {
        label: "Motion Design",
        rotationDeg: 12,
        offsetX: 410.78,
        topPx: 803.84,
        boxWidthPx: 184.359,
        boxHeightPx: 89.62,
      },
    ],
    assets: {
      skyEllipses: `${heroBase}/sky-ellipses.svg`,
      heroBackground: `${heroBase}/hero-composite.png`,
      breadcrumbArrow: `${heroBase}/breadcrumb-arrow.svg`,
      ctaArrow: "/images/pages/home/about/cta-arrow.svg",
      ctaButtonBg: "/images/pages/home/about/cta-button-bg.svg",
    },
  },
  cards: {
    items: [
      {
        id: "ui-ux-design",
        serviceLabel: "Service 001",
        title: "UI/UX Design",
        description: defaultServiceDescription,
        href: "/services/ui-ux-design",
        featured: true,
        subItems: [...defaultServiceSubItems],
      },
      {
        id: "web-design",
        serviceLabel: "Service 002",
        title: "Web Design",
        description: defaultServiceDescription,
        href: "/services/website-design",
        imageReverse: true,
        subItems: [...defaultServiceSubItems],
      },
      {
        id: "saas-design",
        serviceLabel: "Service 003",
        title: "SaaS Design",
        description: defaultServiceDescription,
        href: "/services/saas-design",
        subItems: [...defaultServiceSubItems],
      },
      {
        id: "ai-product-design",
        serviceLabel: "Service 004",
        title: "AI Product Design",
        description: defaultServiceDescription,
        href: "/services/ai-chatbot",
        imageReverse: true,
        subItems: [...defaultServiceSubItems],
      },
      {
        id: "logo-branding",
        serviceLabel: "Service 005",
        title: "Logo and Branding",
        description: defaultServiceDescription,
        href: "/services/logo-design",
        subItems: [...defaultServiceSubItems],
      },
      {
        id: "mobile-app-design",
        serviceLabel: "Service 006",
        title: "Mobile App Design",
        description: defaultServiceDescription,
        href: "/services/mobile-app-design",
        imageReverse: true,
        subItems: [...defaultServiceSubItems],
      },
      {
        id: "web-development",
        serviceLabel: "Service 007",
        title: "Web Development",
        description: defaultServiceDescription,
        href: "/services/website-development",
        subItems: [...defaultServiceSubItems],
      },
    ],
    assets: {
      previewImage: `${cardsBase}/service-preview.png`,
      serviceBadge: `${cardsBase}/service-badge.svg`,
      listArrow: `${cardsBase}/list-arrow.svg`,
      listDivider: `${cardsBase}/list-divider.svg`,
      linkArrowWhite: `${cardsBase}/card-link-arrow-white.svg`,
      linkArrowBlue: `${cardsBase}/card-link-arrow-blue.svg`,
    },
  },
  whyChoose: {
    header: {
      index: "008",
      title: "Why choose us",
      tag: "",
    },
    headline: {
      lineOne: "Why Should You",
      accent: "Choose Us.",
    },
    description:
      "We combine creative thinking, technical expertise, and reliable development to build software, SaaS, and AI solutions that help your business grow.",
    items: [
      {
        index: "01",
        title: "Lifetime Technical Support",
        description:
          "Get reliable technical support beyond project launch to keep your software secure, updated, and performing at its best.",
      },
      {
        index: "02",
        title: "Pause or Cancel Anytime",
        description:
          "Enjoy the flexibility to pause or cancel your project whenever your business needs change, with complete control and no unnecessary hassle.",
      },
      {
        index: "03",
        title: "Transparent & Flexible Pricing",
        description:
          "Get clear project estimates, flexible development plans, and transparent pricing with no unexpected costs.",
      },
      {
        index: "04",
        title: "Reliable & Timely Delivery",
        description:
          "Our experienced development team follows a structured process to deliver high-quality software solutions on schedule.",
      },
    ],
    assets: {
      sectionLine: `${whyBase}/section-line.svg`,
      meetingImage: `${whyBase}/meeting.jpg`,
      featureIcon: `${whyBase}/feature-icon.svg`,
    },
  },
  projects: {
    header: {
      index: "002",
      title: "Our Recent Projects",
      tag: "#Real-World Solutions",
    },
    headline: {
      lineOne: "Explore Our Projects",
      accent: "in Action",
    },
    description:
      "Discover our live software projects and experience the design, functionality, and innovative digital solutions we've built for businesses.",
    items: [
      {
        title: "Real State Website",
        description: defaultServiceDescription,
        ctaLabel: "View Project",
        href: "/projects",
        imageSrc: `${cardsBase}/service-preview.png`,
      },
      {
        title: "Real State Website",
        description: defaultServiceDescription,
        ctaLabel: "View Project",
        href: "/projects",
        imageSrc: `${projectsBase}/hero-photo-2.png`,
      },
      {
        title: "Real State Website",
        description: defaultServiceDescription,
        ctaLabel: "View Project",
        href: "/projects",
        imageSrc: `${projectsBase}/hero-photo-3.png`,
      },
      {
        title: "Real State Website",
        description: defaultServiceDescription,
        ctaLabel: "View Project",
        href: "/projects",
        imageSrc: `${projectsBase}/hero-photo-4.png`,
      },
      {
        title: "Real State Website",
        description: defaultServiceDescription,
        ctaLabel: "View Project",
        href: "/projects",
        imageSrc: `${projectsBase}/hero-photo.png`,
      },
    ],
    assets: {
      sectionLine: `${projectsBase}/section-line.svg`,
      ctaArrow: `${projectsBase}/cta-arrow.svg`,
      ctaButtonBg: `${projectsBase}/cta-button-bg.svg`,
    },
  },
  benefits: {
    header: {
      index: "008",
      title: "WHY CHOOSE US",
      tag: "#Technology & AI",
    },
    headline: {
      lineOne: "Built Around Your",
      accent: "Business Needs.",
    },
    description:
      "Discover how our technology expertise helps turn complex business challenges into reliable, scalable digital solutions.",
    cta: { label: "Start Your Project", href: "/contact" },
    cards: [
      {
        title: "Tailored Software Solutions",
        description:
          "We build custom software designed around your business goals, workflows, and unique requirements.",
        iconSrc: `${benefitsBase}/tailored-software.png`,
        variant: "gradient",
      },
      {
        title: "Scalable Architecture",
        description:
          "Our software solutions are built to support growing users, evolving features, and future business demands.",
        iconSrc: `${benefitsBase}/scalable-architecture.png`,
        variant: "light",
      },
      {
        title: "Security-First Development",
        description:
          "We follow secure development practices to help protect your business data and build reliable applications.",
        iconSrc: `${benefitsBase}/security-first.png`,
        variant: "light",
      },
      {
        title: "Smart AI Integration",
        description:
          "We integrate AI-powered features that automate routine tasks, improve workflows, and increase efficiency.",
        iconSrc: `${benefitsBase}/smart-ai.png`,
        variant: "light",
      },
    ],
    assets: {
      sectionLine: `${benefitsBase}/section-line.svg`,
      ctaArrow: "/images/pages/home/about/cta-arrow.svg",
      ctaButtonBg: "/images/pages/home/about/cta-button-bg.svg",
    },
  },
};