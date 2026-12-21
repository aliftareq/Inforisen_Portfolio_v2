export type ContactSelectOption = {
  value: string;
  label: string;
};

export type ContactMapOffice = {
  id: "bangladesh" | "germany";
  name: string;
  companies: number;
  people: number;
  color: string;
  anchor: { x: number; y: number };
};

export type ContactPageData = {
  hero: {
    breadcrumb: { homeHref: string; currentLabel: string };
    headline: {
      prefix: string;
      accent: string;
    };
    card: {
      title: { plain: string; accent: string };
      highlights: { id: string; label: string }[];
      person: {
        name: string;
        role: string;
        phone: string;
        phoneHref: string;
      };
    };
    assets: {
      skyEllipses: string;
      heroBackground: string;
      breadcrumbArrow: string;
      mascot: string;
      highlightIcon: string;
      contactPhoto: string;
      cardDivider: string;
      whatsappIcon: string;
      selectArrow: string;
    };
  };
  form: {
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    budgetLabel: string;
    serviceLabel: string;
    projectDetailsLabel: string;
    projectDetailsPlaceholder: string;
    submitLabel: string;
    supportEmail: string;
    scheduleMeetingLabel: string;
    scheduleMeetingHref: string;
    budgetOptions: ContactSelectOption[];
    serviceOptions: ContactSelectOption[];
  };
  map: {
    imageSrc: string;
    offices: ContactMapOffice[];
  };
};