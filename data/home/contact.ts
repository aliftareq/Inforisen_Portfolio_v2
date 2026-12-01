import type { ContactData } from "@/types/home/contact";

const imageBase = "/images/pages/home/contact";
const videoBase = "/videos/pages/home/contact";

export const contactData: ContactData = {
  headline: {
    prefix: "Let's Build ",
    mid: "Something ",
    accent: "Exceptional.",
  },
  highlights: [
    { id: "support", label: "24/7 Support" },
    { id: "planning", label: "From Planning to Execution" },
    { id: "delivery", label: "On-Time Project Delivery" },
    { id: "growth", label: "From Build to Growth" },
  ],
  person: {
    name: "Md.Rakibul Hassan",
    role: "Head of Business, InforisenUG",
    phone: "+880 1888529816",
    phoneHref: "https://wa.me/8801888529816",
  },
  form: {
    fullNameLabel: "Full Name",
    emailLabel: "Your Email",
    whatsappLabel: "Whatsapp number",
    projectDetailsLabel: "Project Details",
    submitLabel: "Let's Collaborate",
  },
  assets: {
    sectionBgVideo: `${videoBase}/0_Earth_Planet_1920x1080.mp4`,
    logoIcon: `${imageBase}/logo-icon.png`,
    logoWordmark: `${imageBase}/logo-wordmark.png`,
    headlineLine: `${imageBase}/headline-line.svg`,
    bulletArrow: `${imageBase}/bullet-arrow.svg`,
    contactPhoto: `${imageBase}/contact-photo.png`,
    cardDivider: `${imageBase}/card-divider.svg`,
    whatsappIcon: `${imageBase}/whatsapp-icon.svg`,
    ctaArrow: `${imageBase}/cta-arrow.svg`,
    ctaButtonBg: `${imageBase}/cta-button-bg.svg`,
  },
};