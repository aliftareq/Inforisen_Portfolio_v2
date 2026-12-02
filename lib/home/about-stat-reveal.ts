/** Phase 1 — four stats surface (photo hidden). */
export const ABOUT_STATS_REVEAL_START = 0.62;
export const ABOUT_STATS_REVEAL_END = 0.7;

/** Phase 2 — columns drift apart; photo emerges small → compact in the gap. */
export const ABOUT_STATS_SLIDE_START = 0.7;
export const ABOUT_STATS_SLIDE_END = 0.82;
export const ABOUT_STATS_SLIDE_OFFSET_PX = 200;

export const ABOUT_PHOTO_EMERGE_START = ABOUT_STATS_SLIDE_START;
export const ABOUT_PHOTO_EMERGE_END = ABOUT_STATS_SLIDE_END;

/** Fullscreen at ~87% of pin; remaining scroll holds before sticky exits. */
export const ABOUT_PHOTO_EXPAND_END = 0.87;

/** Pin chrome fully transparent by this fraction of eased grow (before clip overlaps stats). */
export const ABOUT_CHROME_FADE_COMPLETE_AT_GROW = 0.34;

/** Video stack order once grow begins (above stat columns at z-20). */
export const ABOUT_VIDEO_GROW_Z_INDEX = 40;

/** After fullscreen (expand end), fade body-portaled video so pin sticky can release. */
export const ABOUT_PIN_OVERLAY_FADE_START = ABOUT_PHOTO_EXPAND_END;
export const ABOUT_PIN_OVERLAY_FADE_END = 0.96;