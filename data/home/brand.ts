import type { BrandData } from "@/types/home/brand";

const logoBase = "/images/pages/home/brand";

const rowPattern = [
  "logo-1",
  "logo-2",
  "logo-3",
  "logo-4",
  "logo-4",
  "logo-4",
  "logo-4",
  "logo-4",
  "logo-4",
  "logo-4",
  "logo-4",
] as const;

export const brandData: BrandData = {
  heading: {
    prefix: "Chosen by ",
    highlight: "150+ Global Brands",
    suffix: " for Strategic Digital Solutions",
  },
  logos: [
    {
      id: "logo-1",
      src: `${logoBase}/logo-1.svg`,
      alt: "Partner brand",
      width: 71,
      height: 18,
    },
    {
      id: "logo-2",
      src: `${logoBase}/logo-2.svg`,
      alt: "Partner brand",
      width: 57,
      height: 14,
    },
    {
      id: "logo-3",
      src: `${logoBase}/logo-3.svg`,
      alt: "Partner brand",
      width: 71,
      height: 18,
    },
    {
      id: "logo-4",
      src: `${logoBase}/logo-4.svg`,
      alt: "Partner brand",
      width: 47,
      height: 12,
    },
  ],
  layout: {
    groupLeftPx: -191,
    groupTopPx: 0,
    cardWidthPx: 144,
    cardGapPx: 8,
    leftMaskPx: 0,
    leftMaskPxBottom: 0,
    /** Match `rightFadeWidthPx` — brand-section uses one symmetric edge fade on both sides */
    leftFadeWidthPx: 464,
    rightFadeWidthPx: 464,
  },
  marquee: {
    durationSeconds: 52,
    loopCopies: 2,
  },
  rows: [
    {
      id: "row-top",
      topInGroupPx: 0,
      /** 26086:32045 — net clip x = group(-191) + 0 */
      leftInGroupPx: 0,
      /** 1 partial off-canvas; rest read at full opacity with narrow left fade */
      skipLeadingLogos: 1,
      visibleLogoCount: 8,
      logoIds: [...rowPattern],
    },
    {
      id: "row-bottom",
      topInGroupPx: 92,
      /** 26086:31910 — net clip x = group(-191) + 40 = -151 */
      leftInGroupPx: 40,
      skipLeadingLogos: 1,
      visibleLogoCount: 7,
      logoIds: [...rowPattern],
    },
  ],
};