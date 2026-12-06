export type ProjectCategoryId =
  | "all"
  | "smm"
  | "real-estate"
  | "travel"
  | "logistics"
  | "education"
  | "healthcare"
  | "restaurant"
  | "law-firm"
  | "buying-house"
  | "automobile"
  | "saas"
  | "ecommerce";

export type ProjectCategory = {
  id: ProjectCategoryId;
  label: string;
};

export type ProjectCardItem = {
  id: string;
  serviceLabel: string;
  title: string;
  description: string;
  href: string;
  categoryIds: Exclude<ProjectCategoryId, "all">[];
  imageSrc?: string;
};

export type ProjectsPageData = {
  hero: {
    breadcrumb: { homeHref: string; currentLabel: string };
    headline: {
      prefix: string;
      accentPart: string;
    };
    description: string;
    assets: {
      skyEllipses: string;
      heroPattern: string;
      cloud: string;
      breadcrumbArrow: string;
    };
  };
  listing: {
    categories: ProjectCategory[];
    items: ProjectCardItem[];
    assets: {
      serviceBadge: string;
      linkArrowWhite: string;
      previewImage: string;
    };
  };
};