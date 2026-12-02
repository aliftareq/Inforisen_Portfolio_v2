/** Pin runway for desktop Services scroll sequence */
export const SERVICES_SECTION_PIN_CLASS = "lg:h-[320vh] max-lg:h-auto";

/** ScrollTrigger scrub smoothing (seconds) — higher = slower, softer follow */
export const SERVICES_SCROLL_SCRUB = 1.15;

/** GSAP timeline total duration (position space) */
export const SERVICES_TIMELINE_DURATION = 1.5;

/**
 * One shared beat length — copy 1↔2↔3 and matching card layer exits
 * always share start time + duration (scroll-synced pairs).
 */
export const SERVICES_TL_TRANS_DUR = 0.4;

/** Service 1 + front card (image 1) */
export const SERVICES_TL_HOLD_1_END = 0.12;

/**
 * Service 1 → 2: copy1 out + copy2 in + front card out — all parallel.
 * Maps: copy1 ↔ front, then copy2 ↔ mid.
 */
export const SERVICES_TL_TRANS_1_2_AT = 0.12;

/** Service 2 + mid card (image 2) dwell */
export const SERVICES_TL_TRANS_2_3_AT = 0.7;

/** Service 3 + back card (image 3) dwell to pin end */
export const SERVICES_TL_HOLD_3_AT = 1.1;
export const SERVICES_TL_HOLD_3_DUR = 0.4;

/** Switch active copy as soon as the paired crossfade starts */
export const SERVICES_ACTIVE_INDEX_2 = SERVICES_TL_TRANS_1_2_AT;
export const SERVICES_ACTIVE_INDEX_3 = SERVICES_TL_TRANS_2_3_AT;