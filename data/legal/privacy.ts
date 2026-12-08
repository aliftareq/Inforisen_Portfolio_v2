import { createLegalSections, legalHeroAssets } from "@/data/legal/shared";
import type { LegalPageData } from "@/types/legal/page";

export const privacyPolicyPageData: LegalPageData = {
  tabId: "privacy",
  hero: {
    breadcrumb: { homeHref: "/", currentLabel: "Privacy policy" },
    headline: {
      prefix: "Our Commitment to Privacy &",
      accentPart: "Data Protection",
    },
    description:
      "Learn how Inforisen collects, uses, and safeguards personal information across our website and digital services.",
    lastUpdatedLabel: "Last Updated March 30, 2026",
  },
  search: {
    placeholder: "Search info...",
    submitLabel: "Search policy content",
  },
  sections: createLegalSections(),
  assets: legalHeroAssets,
};
