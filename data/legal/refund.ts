import { createLegalSections, legalHeroAssets } from "@/data/legal/shared";
import type { LegalPageData } from "@/types/legal/page";

export const refundPolicyPageData: LegalPageData = {
  tabId: "refund",
  hero: {
    breadcrumb: { homeHref: "/", currentLabel: "Refund policy" },
    headline: {
      prefix: "Transparent Policies for",
      accentPart: "Refunds & Billing",
    },
    description:
      "Review how Inforisen handles refunds, cancellations, and billing adjustments for our services.",
    lastUpdatedLabel: "Last Updated March 30, 2026",
  },
  search: {
    placeholder: "Search info...",
    submitLabel: "Search policy content",
  },
  sections: createLegalSections(),
  assets: legalHeroAssets,
};
