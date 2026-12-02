/** Pin runway for desktop Services scroll sequence */
export const SERVICES_SECTION_PIN_CLASS = "lg:h-[320vh] max-lg:h-auto";

/** ScrollTrigger scrub smoothing (seconds) — higher = slower, softer follow */
export const SERVICES_SCROLL_SCRUB = 1.15;

/** GSAP timeline total duration (position space) */
export const SERVICES_TIMELINE_DURATION = 1.5;

/** Copy rests at service 1, then transition 1 → 2 */
export const SERVICES_TL_HOLD_1_END = 0.2;
export const SERVICES_TL_TRANS_1_AT = 0.2;
export const SERVICES_TL_TRANS_1_DUR = 0.3;

/** Copy rests at service 2 (full layout like service 1) */
export const SERVICES_TL_HOLD_2_END = 0.65;

/** Transition 2 → 3 */
export const SERVICES_TL_TRANS_2_AT = 0.65;
export const SERVICES_TL_TRANS_2_DUR = 0.3;

/** Copy rests at service 3 through end of pin */
export const SERVICES_TL_HOLD_3_AT = 0.95;
export const SERVICES_TL_HOLD_3_DUR = 0.55;

export const SERVICES_TL_BEAT_DUR = 0.3;

/** Card stack slide beats — longer than copy for slower horizontal exits */
export const SERVICES_TL_LAYER_BEAT_DUR = 0.52;

/** Active service thresholds (progress * TIMELINE_DURATION) */
export const SERVICES_ACTIVE_INDEX_2 = 0.5;
export const SERVICES_ACTIVE_INDEX_3 = 0.95;