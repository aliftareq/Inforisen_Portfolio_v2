export type HumanXAiSectionHeader = {
  index: string;
  title: string;
  tag: string;
};

export type HumanXAiData = {
  header: HumanXAiSectionHeader;
  headline: {
    lineOne: string;
    accentLineOne: string;
    accentLineTwo: string;
  };
  description: string;
  assets: {
    sectionLine: string;
    toolsStrip: string;
    explorePlanCard: string;
    stepTimeline: string;
  };
};