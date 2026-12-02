/** Phase 1 — four stats surface (photo hidden). */
export const ABOUT_STATS_REVEAL_START = 0.62;
export const ABOUT_STATS_REVEAL_END = 0.7;

/** Phase 2 — columns drift apart; photo emerges small → compact in the gap. */
export const ABOUT_STATS_SLIDE_START = 0.7;
export const ABOUT_STATS_SLIDE_END = 0.82;
export const ABOUT_STATS_SLIDE_OFFSET_PX = 200;

export const ABOUT_PHOTO_EMERGE_START = ABOUT_STATS_SLIDE_START;
export const ABOUT_PHOTO_EMERGE_END = ABOUT_STATS_SLIDE_END;

/** Phase 3 — compact photo → fullscreen. */
export const ABOUT_PHOTO_EXPAND_START = 0.82;
export const ABOUT_PHOTO_EXPAND_END = 0.93;