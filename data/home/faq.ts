import type { FaqData } from "@/types/home/faq";

const assetBase = "/images/pages/home/faq";

export const faqData: FaqData = {
  header: {
    index: "009",
    title: "FAQ'S",
    tag: "#Support & Clarity",
  },
  headline: {
    lineOne: "Find the Answers You're",
    accent: "Looking For.",
  },
  description:
    "Find clear answers to common questions about our services, development process, project timelines, and ongoing support.",
  cta: {
    statusLabel: "Ready for Your Next Project",
    title: "Have Something in Mind? Let's Talk.",
    teamLabel: "Creative Team",
    buttonLabel: "Schedule a call",
    href: "/contact",
  },
  items: [
    {
      id: "services",
      question: "What services does Inforisen offer?",
      answer:
        "We specialize in custom software development, SaaS platforms, UI/UX design, web and mobile applications, AI automation, and cloud-based solutions tailored to your business needs.",
    },
    {
      id: "saas",
      question: "Can you build a custom SaaS platform for my business?",
      answer:
        "Yes. We partner with you from discovery through launch to design, build, and scale a SaaS product around your users, pricing model, and growth goals.",
    },
    {
      id: "cost",
      question: "How much does it cost to develop a software project?",
      answer:
        "Investment depends on scope, integrations, and timeline. After a short discovery call we provide a clear estimate and phased plan so you know cost and milestones upfront.",
    },
    {
      id: "timeline",
      question: "How long does it take to develop a software product?",
      answer:
        "Typical engagements range from a few weeks for focused MVPs to several months for full platforms. We align milestones with your priorities and share realistic delivery dates at kickoff.",
    },
    {
      id: "ai",
      question: "Can you integrate AI into my existing software?",
      answer:
        "Yes. We add AI features such as automation, recommendations, and intelligent search into existing products using secure APIs and workflows that fit your current stack.",
    },
    {
      id: "support",
      question: "Do you provide support after the project is launched?",
      answer:
        "We offer ongoing maintenance, monitoring, and feature evolution so your product stays reliable, secure, and ready for the next release.",
    },
  ],
  assets: {
    sectionLine: `${assetBase}/section-line.svg`,
    ctaDeco: `${assetBase}/cta-deco.svg`,
    ctaArrow: `${assetBase}/cta-arrow.svg`,
    ctaButtonBg: `${assetBase}/cta-button-bg.svg`,
    statusDot: `${assetBase}/status-dot.svg`,
    teamAvatars: `${assetBase}/team-avatars.png`,
    accordionChevron: `${assetBase}/accordion-chevron.svg`,
  },
};