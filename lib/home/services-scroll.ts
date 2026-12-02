/** Pin runway for desktop Services scroll sequence */
export const SERVICES_SECTION_PIN_CLASS = "lg:h-[320vh] max-lg:h-auto";

/** ScrollTrigger scrub smoothing (seconds) — higher = slower, softer follow */
export const SERVICES_SCROLL_SCRUB = 1.15;

/** GSAP timeline total duration (position space) */
export const SERVICES_TIMELINE_DURATION = 1.2;

/** Timeline beat positions */
export const SERVICES_TL_COPY_1_OUT = 0.3;
export const SERVICES_TL_COPY_2_IN = 0.3;
export const SERVICES_TL_COPY_2_OUT = 0.6;
export const SERVICES_TL_COPY_3_IN = 0.6;
export const SERVICES_TL_HOLD = 0.9;
export const SERVICES_TL_BEAT_DUR = 0.3;
/** Card stack slide beats — longer than copy for slower horizontal exits */
export const SERVICES_TL_LAYER_BEAT_DUR = 0.52;

/** Active service thresholds (progress * TIMELINE_DURATION) */
export const SERVICES_ACTIVE_INDEX_2 = 0.45;
export const SERVICES_ACTIVE_INDEX_3 = 0.75;