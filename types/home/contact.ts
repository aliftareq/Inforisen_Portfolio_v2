export type ContactHighlight = {
  id: string;
  label: string;
};

export type ContactPerson = {
  name: string;
  role: string;
  phone: string;
  phoneHref: string;
};

export type ContactFormCopy = {
  fullNameLabel: string;
  emailLabel: string;
  whatsappLabel: string;
  projectDetailsLabel: string;
  submitLabel: string;
};

export type ContactData = {
  headline: {
    prefix: string;
    mid: string;
    accent: string;
  };
  highlights: ContactHighlight[];
  person: ContactPerson;
  form: ContactFormCopy;
  assets: {
    sectionBgVideo: string;
    logoIcon: string;
    logoWordmark: string;
    headlineLine: string;
    bulletArrow: string;
    contactPhoto: string;
    cardDivider: string;
    whatsappIcon: string;
    ctaArrow: string;
    ctaButtonBg: string;
  };
};