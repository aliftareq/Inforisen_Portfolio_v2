import type { AboutPageData } from "@/types/about/page";

const heroBase = "/images/pages/about/hero";
const introBase = "/images/pages/about/intro";
const storyBase = "/images/pages/about/story";
const missionBase = "/images/pages/about/mission";
const whyBase = "/images/pages/about/why-work";
const ctaArrow = "/images/pages/home/about/cta-arrow.svg";
const ctaButtonBg = "/images/pages/home/about/cta-button-bg.svg";

export const aboutPageData: AboutPageData = {
  hero: {
    breadcrumb: { homeHref: "/", currentLabel: "About Us" },
    headline: {
      prefix: "Get to Know the People",
      accentParts: ["Behind Inforisen."],
    },
    description:
      "Discover how we transform ideas into innovative software, SaaS platforms, and AI-powered solutions that make a real impact.",
    cta: { label: "Schedule a call", href: "/contact" },
    pills: [],
    carousel: {
      wideSrc: `${heroBase}/carousel-wide.jpg`,
      narrowSrc: `${heroBase}/carousel-narrow.jpg`,
    },
    assets: {
      skyEllipses: `${heroBase}/sky-ellipses.svg`,
      heroBackground: `${heroBase}/hero-scene.png`,
      breadcrumbArrow: `${heroBase}/breadcrumb-arrow.svg`,
      ctaArrow,
      ctaButtonBg,
    },
  },
  teamIntro: {
    statementPrimary:
      "WE'RE A TEAM OF CREATIVE MINDS AND SKILLED ENGINEERS, BUILDING SMARTER DIGITAL ",
    statementSecondary:
      "SOLUTIONS THAT SOLVE REAL BUSINESS CHALLENGES.",
    cta: { label: "Explore Services", href: "/services" },
    stats: [
      {
        id: "businesses",
        value: "52+",
        label: "Businesses We've Worked With",
        index: "(01)",
        background: "#E0DAFF",
        heightClass: "h-[280px]",
        thumbnailSrc: `${introBase}/stat-thumb.jpg`,
        indexPlacement: "bottom",
      },
      {
        id: "satisfaction",
        value: "98%",
        label: "Client Satisfaction & Feedback",
        index: "(02)",
        background: "#FFE1AA",
        heightClass: "h-[220px]",
        offsetClass: "mt-[60px]",
        valuePlacement: "bottom",
      },
      {
        id: "team",
        value: "40+",
        label: "Creative Minds Behind Our Success",
        index: "(03)",
        background: "#DBEBFF",
        heightClass: "h-[280px]",
        thumbnailSrc: `${introBase}/stat-thumb.jpg`,
        indexPlacement: "bottom",
      },
    ],
    assets: { ctaArrow, ctaButtonBg },
  },
  story: {
    header: {
      index: "009",
      title: "Our Story",
      tag: "",
    },
    headline: {
      lineOne: "Find the Answers You're",
      accent: "Looking For.",
    },
    cta: { label: "Meet Our Team", href: "/contact" },
    tabs: [
      {
        id: "beginning",
        label: "Our Beginning",
        heroImage: `${storyBase}/team.jpg`,
      },
      {
        id: "journey",
        label: "Our Journey",
        heroImage: `${whyBase}/meeting.jpg`,
      },
    ],
    cards: [
      {
        title: "Where Our Story Began",
        body: "Our mission is to simplify complex challenges through human creativity and innovative technology, helping businesses grow with confidence.",
      },
      {
        title: "From Vision to Innovation",
        body: "Our mission is to simplify complex challenges through human creativity and innovative technology, helping businesses grow with confidence.",
      },
    ],
    assets: {
      sectionLine: "/images/pages/home/about/section-line.svg",
      ctaArrow,
      ctaButtonBg,
    },
  },
  mission: {
    header: {
      index: "003",
      title: "Our Mission",
      tag: "",
    },
    headline: {
      prefix: "Turning Bold Ideas Into ",
      accent: "Digital Reality.",
    },
    description:
      "Our mission is to simplify complex challenges through human creativity and innovative technology, helping businesses grow with confidence.",
    cta: { label: "View Our Work", href: "/projects", variant: "white" },
    wordmark: {
      before: "INF",
      after: "RISEN",
      photoSrc: `${missionBase}/wordmark-photo.jpg`,
    },
    gallery: {
      tallSrc: `${missionBase}/tall.jpg`,
      shortCoverSrc: `${missionBase}/short-cover.jpg`,
      shortOverlaySrc: `${missionBase}/short-overlay.png`,
    },
    assets: {
      sectionLine: "/images/pages/home/about/section-line.svg",
    },
  },
  whyWork: {
    header: {
      index: "008",
      title: "WHY WORK WITH US",
      tag: "",
    },
    headline: {
      lineOne: "What Makes Inforisen ",
      accent: "Different?",
    },
    description:
      "Discover what makes Inforisen different through expert development, innovative solutions, transparent communication, and a commitment to your business success.",
    cta: { label: "Start Your Project", href: "/contact" },
    features: [
      {
        id: "support",
        title: "Always-On Customer Support",
        icon: `${whyBase}/icon-support.svg`,
      },
      {
        id: "costs",
        title: "No Hidden Costs, No Surprises",
        icon: `${whyBase}/icon-costs.svg`,
      },
      {
        id: "cancel",
        title: "Freedom to Cancel Anytime",
        icon: `${whyBase}/icon-support.svg`,
      },
      {
        id: "trust",
        title: "Your Trust, Our Priority",
        icon: `${whyBase}/icon-trust.svg`,
      },
    ],
    assets: {
      sectionLine: "/images/pages/services/why-choose/section-line.svg",
      meetingImage: `${whyBase}/meeting.jpg`,
      ctaArrow,
      ctaButtonBg,
    },
  },
};