import type { LegalSection, LegalTab } from "@/types/legal/page";

const heroBase = "/images/pages/about/hero";

export const legalHeroAssets = {
  skyEllipses: `${heroBase}/sky-ellipses.svg`,
  heroBackground: `${heroBase}/hero-scene.png`,
  breadcrumbArrow: `${heroBase}/breadcrumb-arrow.svg`,
} as const;

export const legalTabs: LegalTab[] = [
  { id: "privacy", label: "Privacy Policy", href: "/privacy-policy" },
  { id: "terms", label: "Terms & Condition", href: "/terms" },
  { id: "refund", label: "Refund policy", href: "/refund-policy" },
];

/** Shared placeholder body from Figma legal frames until real copy is provided. */
export const legalPlaceholderBody =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.";

export function createLegalSections(count = 5): LegalSection[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `section-${index + 1}`,
    title: "Dummy text",
    body: legalPlaceholderBody,
  }));
}
