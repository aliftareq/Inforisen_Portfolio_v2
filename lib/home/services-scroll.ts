/** Pin runway for desktop Services scroll sequence */
export const SERVICES_SECTION_PIN_CLASS = "lg:h-[320vh] max-lg:h-auto";

/** ScrollTrigger scrub smoothing (seconds) — higher = slower, softer follow */
export const SERVICES_SCROLL_SCRUB = 1.15;

/** GSAP timeline total duration (position space) */
export const SERVICES_TIMELINE_DURATION = 1.85;

/** Dwell + exit/enter beat length (copy + matching card slide) */
export const SERVICES_TL_TRANS_DUR = 0.35;

/** Service 1 rests */
export const SERVICES_TL_HOLD_1_END = 0.15;

/** Copy 1 exits + front card slides — then copy 2 enters (sequential, no overlap) */
export const SERVICES_TL_COPY_1_OUT_AT = 0.15;
export const SERVICES_TL_COPY_2_IN_AT = 0.5;

/** Service 2 rests at full layout */
export const SERVICES_TL_COPY_2_OUT_AT = 1;

/** Copy 2 exits + mid card slides — then copy 3 enters */
export const SERVICES_TL_COPY_3_IN_AT = 1.35;

/** Service 3 rests through end of pin */
export const SERVICES_TL_HOLD_3_AT = 1.7;
export const SERVICES_TL_HOLD_3_DUR = 0.15;

/** Active service thresholds (progress * TIMELINE_DURATION) */
export const SERVICES_ACTIVE_INDEX_2 = 0.85;
export const SERVICES_ACTIVE_INDEX_3 = 1.7;