import { createLegalSections, legalHeroAssets } from "@/data/legal/shared";
import type { LegalPageData } from "@/types/legal/page";

export const termsPageData: LegalPageData = {
  tabId: "terms",
  hero: {
    breadcrumb: { homeHref: "/", currentLabel: "Terms & Condition" },
    headline: {
      prefix: "Terms that Keep Collaboration",
      accentPart: "Clear & Fair",
    },
    description:
      "Understand the rules that govern your use of Inforisen products, services, and digital experiences.",
    lastUpdatedLabel: "Last Updated March 30, 2026",
  },
  search: {
    placeholder: "Search info...",
    submitLabel: "Search policy content",
  },
  sections: createLegalSections(),
  assets: legalHeroAssets,
};
