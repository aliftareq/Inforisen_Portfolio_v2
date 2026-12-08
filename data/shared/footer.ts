import type { FooterData } from "@/types/shared/footer";

export const footerData: FooterData = {
  assets: {
    backgroundSrc: "/images/shared/footer-bg.svg",
    logoMarkSrc: "/images/shared/logo-mark.png",
    logoWordmarkSrc: "/images/shared/footer-wordmark.png",
    watermarkSrc: "/images/shared/footer/watermark-wordmark.png",
    scrollTopArrowSrc: "/images/shared/footer/scroll-top-arrow.svg",
    scrollTopDotSrc: "/images/shared/footer/scroll-top-dot.svg",
  },
  logo: {
    href: "/",
    alt: "Inforisen",
    description:
      "Inforisen delivers innovative software, SaaS, AI, and digital solutions that help businesses grow and succeed.",
  },
  aiDiscovery: {
    title: "Discover Inforisen with AI",
    items: [
      {
        label: "ChatGPT",
        href: "https://chatgpt.com",
        iconSrc: "/images/shared/footer/ai-chatgpt.png",
        imageClassName:
          "pointer-events-none absolute top-0 left-[-45.66%] h-full w-[190.57%] max-w-none object-cover",
      },
      {
        label: "Perplexity",
        href: "https://www.perplexity.ai",
        iconSrc: "/images/shared/footer/ai-perplexity.png",
        imageClassName:
          "pointer-events-none absolute inset-0 size-full max-w-none object-cover",
      },
      {
        label: "Copilot",
        href: "https://copilot.microsoft.com",
        iconSrc: "/images/shared/footer/ai-copilot.png",
        imageClassName:
          "pointer-events-none absolute top-[-38.6%] left-[-5.26%] h-[156.74%] w-[263.16%] max-w-none object-cover",
      },
    ],
  },
  services: {
    title: "Our Services",
    columns: [
      [
        { label: "UIU/UX Design", href: "/services/ui-ux-design" },
        { label: "Website Design", href: "/services/website-design" },
        { label: "SaaS Design", href: "/services/saas-design" },
        { label: "Website Development", href: "/services/website-development" },
        { label: "Full Stack Devellopment", href: "/services/full-stack-development" },
        { label: "Mobile App Design", href: "/services/mobile-app-design" },
        { label: "App Development", href: "/services/app-development" },
      ],
      [
        { label: "AI Chatbot", href: "/services/ai-chatbot" },
        { label: "MVP Development", href: "/services/mvp-development" },
        { label: "AI Customer Support", href: "/services/ai-customer-support" },
        { label: "Video Editing", href: "/services/video-editing" },
        { label: "Logo Design", href: "/services/logo-design" },
        { label: "Facebook Ads", href: "/services/facebook-ads" },
        { label: "Facebook Marketing", href: "/services/facebook-marketing" },
      ],
    ],
  },
  quickLinks: {
    title: "Quick Links",
    links: [
      { label: "Services", href: "/services" },
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Pricing", href: "/pricing" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
    ],
  },
  contact: {
    title: "Contact Information",
    items: [
      {
        label: "info@inforisen.com",
        href: "mailto:info@inforisen.com",
        iconSrc: "/images/shared/footer/icon-email.svg",
      },
      {
        label: "+8801352563763",
        href: "tel:+8801352563763",
        iconSrc: "/images/shared/footer/icon-phone.svg",
      },
      {
        label: "+8801352563763",
        href: "https://wa.me/8801352563763",
        iconSrc: "/images/shared/footer/icon-whatsapp.svg",
      },
    ],
  },
  social: {
    title: "Follow Us On Social Media",
    items: [
      {
        label: "Instagram",
        href: "https://instagram.com",
        iconSrc: "/images/shared/footer/social-instagram.svg",
      },
      {
        label: "Behance",
        href: "https://behance.net",
        iconSrc: "/images/shared/footer/social-behance.png",
        imageClassName:
          "pointer-events-none absolute top-[-13.84%] left-[-19.44%] h-[129.6%] w-[138.32%] max-w-none object-cover",
      },
      {
        label: "Dribbble",
        href: "https://dribbble.com",
        iconSrc: "/images/shared/footer/social-dribbble.svg",
        imageClassName:
          "pointer-events-none absolute top-1/2 left-1/2 size-[20.727px] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com",
        iconSrc: "/images/shared/footer/social-linkedin.svg",
      },
      {
        label: "Facebook",
        href: "https://facebook.com",
        iconSrc: "/images/shared/footer/social-facebook.svg",
        imageClassName:
          "pointer-events-none absolute top-1/2 left-1/2 size-[17.273px] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain",
      },
    ],
  },
  cta: {
    headingLine1: "Let's Discuss with",
    headingPrefix: "our ",
    headingHighlight: "Business Development",
    headingSuffix: " Team.",
    buttonLabel: "Start a project",
    href: "/contact",
    iconSrc: "/images/shared/footer/cta-arrow.svg",
  },
  legal: {
    copyrightPrefix: "© Copyright 2026",
    brandName: "Inforisen",
    copyrightSuffix: "all rights reserved.",
    links: [
      { label: "Terms and Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Refund Policy", href: "/refund-policy" },
    ],
  },
};