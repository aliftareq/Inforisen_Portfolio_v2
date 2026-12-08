export type LegalTabId = "privacy" | "terms" | "refund";

export type LegalTab = {
  id: LegalTabId;
  label: string;
  href: string;
};

export type LegalSection = {
  id: string;
  title: string;
  body: string;
};

export type LegalPageData = {
  tabId: LegalTabId;
  hero: {
    breadcrumb: {
      homeHref: string;
      currentLabel: string;
    };
    headline: {
      prefix: string;
      accentPart: string;
    };
    description: string;
    lastUpdatedLabel: string;
  };
  search: {
    placeholder: string;
    submitLabel: string;
  };
  sections: LegalSection[];
  assets: {
    skyEllipses: string;
    heroBackground: string;
    breadcrumbArrow: string;
  };
};
