export type HumanXAiSectionHeader = {
  index: string;
  title: string;
  tag: string;
};

export type HumanXAiToolIcon = {
  id: string;
  name: string;
  iconSrc: string;
  iconBgSrc?: string;
};

export type HumanXAiExplorePill = {
  id: string;
  label: string;
  iconSrc: string;
  iconBgSrc?: string;
};

export type HumanXAiData = {
  header: HumanXAiSectionHeader;
  headline: {
    lineOne: string;
    accentLineOne: string;
    accentLineTwo: string;
  };
  description: string;
  explore: {
    title: string;
    body: string;
    pills: HumanXAiExplorePill[];
  };
  timeline: {
    stepLabel: string;
  };
  assets: {
    sectionLine: string;
    toolsStrip: string;
    explorePlanCard: string;
    stepTimeline: string;
    hubChrome: string;
    hubDisc: string;
    hubMark: string;
    exploreGradient: string;
  };
  strip: {
    leftLane: HumanXAiToolIcon[];
    rightLane: HumanXAiToolIcon[];
    staticLeftX: number[];
    staticRightX: number[];
    staticLeftOpacity: number[];
    staticRightOpacity: number[];
  };
};