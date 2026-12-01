export type BrandLogo = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type BrandHeading = {
  prefix: string;
  highlight: string;
  suffix: string;
};

/** Figma 26086:31908 marquee geometry */
export type BrandMarqueeLayout = {
  /** Group 2147228446 within the 1320×176 clip */
  groupLeftPx: number;
  groupTopPx: number;
  cardWidthPx: number;
  cardGapPx: number;
  /** Solid white through x=189 on the 1320 strip (top row) */
  leftMaskPx: number;
  /** Narrower left solid for bottom row (staggered +40px) so one more cell reads in */
  leftMaskPxBottom: number;
  leftFadeWidthPx: number;
  rightFadeWidthPx: number;
};

export type BrandLogoRow = {
  /** Figma row frames: 32045 (top), 31910 (bottom) */
  id: "row-top" | "row-bottom";
  topInGroupPx: number;
  leftInGroupPx: number;
  /** Fully off-canvas cards not rendered (peeking row starts at index 2) */
  skipLeadingLogos: number;
  /** Rendered cells in row (includes one partial in left fade + 7 full) */
  visibleLogoCount: number;
  logoIds: string[];
};

export type BrandMarqueeMotion = {
  /** One full loop along duplicated track */
  durationSeconds: number;
  /** How many times row logoIds repeat on the track (min 2 for seamless loop) */
  loopCopies: number;
};

/** Figma 26086:31905 / 26086:31906 */
export type BrandData = {
  heading: BrandHeading;
  logos: BrandLogo[];
  layout: BrandMarqueeLayout;
  rows: BrandLogoRow[];
  marquee: BrandMarqueeMotion;
};