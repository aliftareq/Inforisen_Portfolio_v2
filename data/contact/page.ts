import type { ContactPageData } from "@/types/contact/page";

const aboutHeroBase = "/images/pages/about/hero";
const homeContactBase = "/images/pages/home/contact";
const contactBase = "/images/pages/contact-page";

export const contactPageData: ContactPageData = {
  hero: {
    breadcrumb: { homeHref: "/", currentLabel: "Contact Us" },
    headline: {
      prefix: "Let's Connect & Build Something",
      accent: "Great Together.",
    },
    card: {
      title: {
        plain: "Have a Project in Mind?",
        accent: "Let's Talk.",
      },
      highlights: [
        { id: "support", label: "24/7 Dedicated Customer Support" },
        { id: "pause", label: "Freedom to Pause or Cancel Anytime" },
        { id: "control", label: "Complete Control Over Your Project" },
        {
          id: "refund",
          label: "Flexible & Transparent Refund Options",
        },
      ],
      person: {
        name: "Md.Rakibul Hassan",
        role: "Head of Business, InforisenUG",
        phone: "+880 1888529816",
        phoneHref: "https://wa.me/8801888529816",
      },
    },
    assets: {
      skyEllipses: `${aboutHeroBase}/sky-ellipses.svg`,
      heroBackground: `${aboutHeroBase}/hero-scene.png`,
      breadcrumbArrow: `${aboutHeroBase}/breadcrumb-arrow.svg`,
      mascot: `${contactBase}/robot-body.webp`,
      highlightIcon: "/images/shared/icons/brand-right-icon.svg",
      contactPhoto: `${homeContactBase}/contact-photo.png`,
      cardDivider: `${homeContactBase}/card-divider.svg`,
      whatsappIcon: `${homeContactBase}/whatsapp-icon.svg`,
      selectArrow: "/images/shared/icons/down-chevron.svg",
    },
  },
  form: {
    fullNameLabel: "Full name",
    fullNamePlaceholder: "Enter your full name",
    emailLabel: "E-mail",
    emailPlaceholder: "yourmail.@gmail.com",
    whatsappLabel: "Whatsapp",
    whatsappPlaceholder: "+880.........................",
    budgetLabel: "Budget range",
    serviceLabel: "Select service",
    projectDetailsLabel: "Project details",
    projectDetailsPlaceholder: "Tell us about your project...",
    submitLabel: "Send Inquiry",
    supportEmail: "inforisen@gmail.com",
    scheduleMeetingLabel: "Schedule a Meeting",
    scheduleMeetingHref: "mailto:inforisen@gmail.com?subject=Schedule%20a%20meeting",
    budgetOptions: [
      { value: "2k-5k", label: "$2k - $5k" },
      { value: "5k-10k", label: "$5k - $10k" },
      { value: "10k-25k", label: "$10k - $25k" },
      { value: "25k-plus", label: "$25k+" },
    ],
    serviceOptions: [
      { value: "ui-ux", label: "UI/UX Design" },
      { value: "web-mobile", label: "Web & Mobile Apps" },
      { value: "saas", label: "SaaS Development" },
      { value: "ai", label: "AI & Automation" },
    ],
  },
  map: {
    imageSrc: `${contactBase}/contact-map-land.svg`,
    offices: [
      {
        id: "bangladesh",
        name: "Bangladesh",
        companies: 1,
        people: 32,
        color: "#DA77F2",
        anchor: { x: 984.6, y: 307.2 },
      },
      {
        id: "germany",
        name: "Germany",
        companies: 6,
        people: 281,
        color: "#8098F9",
        anchor: { x: 689.4, y: 187.7 },
      },
    ],
  },
};