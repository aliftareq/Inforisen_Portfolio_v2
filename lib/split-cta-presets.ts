export type SplitCtaVariant = "black" | "white" | "blur";

export type SplitCtaPreset = {
  arrowSrc: string;
  buttonBgSrc: string;
  labelClassName: string;
};

const careersCtaBase = "/images/pages/careers";

/** Figma split-CTA skins — same layout, different arrow + pill artwork */
export const splitCtaPresets: Record<SplitCtaVariant, SplitCtaPreset> = {
  black: {
    arrowSrc: "/images/pages/home/about/cta-arrow.svg",
    buttonBgSrc: "/images/pages/home/about/cta-button-bg.svg",
    labelClassName: "text-white",
  },
  white: {
    arrowSrc: `${careersCtaBase}/cta-arrow-white.svg`,
    buttonBgSrc: `${careersCtaBase}/cta-button-bg-white.svg`,
    labelClassName: "text-black",
  },
  blur: {
    arrowSrc: `${careersCtaBase}/cta-arrow-blur.svg`,
    buttonBgSrc: `${careersCtaBase}/cta-button-bg-blur.svg`,
    labelClassName: "text-white",
  },
};