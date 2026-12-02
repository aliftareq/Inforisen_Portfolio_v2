/** Pin runway for desktop Services scroll sequence */
export const SERVICES_SECTION_PIN_CLASS = "lg:h-[360vh] max-lg:h-auto";

/** ScrollTrigger scrub smoothing (seconds) — higher = slower, softer follow */
export const SERVICES_SCROLL_SCRUB = 1.15;

/** Duration of every exit / enter tween (timeline seconds) */
export const T_DUR = 0.3;

/** Idle before first exit */
export const T_HOLD_1 = 0.15;

/** Copy 1 + front pic exit (0.15 → 0.45) */
export const T_EXIT_1_AT = 0.15;

/** Copy 2 enters — strictly after exit 1 (0.45 → 0.75) */
export const T_ENTER_2_AT = 0.45;

/** Copy 2 + mid pic exit (0.90 → 1.20) */
export const T_EXIT_2_AT = 0.9;

/** Copy 3 enters — strictly after exit 2 (1.20 → 1.50) */
export const T_ENTER_3_AT = 1.2;

/** Timeline end — hold 3 pads here */
export const T_END = 1.8;

export const SERVICES_TIMELINE_DURATION = T_END;

/** Active index thresholds (ScrollTrigger progress 0..1) */
export const ACTIVE_INDEX_2 = T_ENTER_2_AT / T_END;
export const ACTIVE_INDEX_3 = T_ENTER_3_AT / T_END;

/** Hold 3 padding tween */
export const T_HOLD_3_DUR = T_END - (T_ENTER_3_AT + T_DUR);
export const T_HOLD_3_AT = T_ENTER_3_AT + T_DUR;