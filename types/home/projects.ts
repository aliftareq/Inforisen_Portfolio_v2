export type ProjectsSectionHeader = {
  index: string;
  title: string;
  tag: string;
};

export type ProjectsData = {
  header: ProjectsSectionHeader;
  backgroundHeading: string;
  cta: {
    label: string;
    href: string;
  };
  scrollHint: string;
  /** Cube face textures in scroll order (edit length to add/remove faces) */
  heroCubeFaces: string[];
  assets: {
    heroPhoto: string;
    sectionLine: string;
    ctaArrow: string;
    ctaButtonBg: string;
    scrollMouse: string;
  };
};