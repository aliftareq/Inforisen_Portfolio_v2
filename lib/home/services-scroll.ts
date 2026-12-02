/** Pin runway for desktop Services scroll sequence */
export const SERVICES_SECTION_PIN_CLASS = "lg:h-[480vh] max-lg:h-auto";

/** ScrollTrigger scrub smoothing (seconds) — higher = slower, softer follow */
export const SERVICES_SCROLL_SCRUB = 1.25;

/** Duration of every exit / enter tween (copy + paired pic use the same value) */
export const T_DUR = 0.42;

/** Idle before first exit */
export const T_HOLD_1 = 0.2;

/** Copy 1 + front pic exit */
export const T_EXIT_1_AT = 0.2;

/** Copy 2 enters — strictly after exit 1 */
export const T_ENTER_2_AT = T_EXIT_1_AT + T_DUR;

/** Copy 2 + mid pic exit — hold after copy 2 is fully in */
export const T_EXIT_2_AT = T_ENTER_2_AT + T_DUR + 0.2;

/** Copy 3 enters — strictly after exit 2 */
export const T_ENTER_3_AT = T_EXIT_2_AT + T_DUR;

/** Timeline end — hold 3 pads here */
export const T_END = T_ENTER_3_AT + T_DUR + 0.4;

export const SERVICES_TIMELINE_DURATION = T_END;

/** Active index thresholds (ScrollTrigger progress 0..1) */
export const ACTIVE_INDEX_2 = T_ENTER_2_AT / T_END;
export const ACTIVE_INDEX_3 = T_ENTER_3_AT / T_END;

/** Hold 3 padding tween */
export const T_HOLD_3_DUR = T_END - (T_ENTER_3_AT + T_DUR);
export const T_HOLD_3_AT = T_ENTER_3_AT + T_DUR;