/** Pin runway for desktop Services scroll sequence */
export const SERVICES_SECTION_PIN_CLASS = "lg:h-[480vh] max-lg:h-auto";

/** ScrollTrigger scrub smoothing (seconds) — higher = slower, softer follow */
export const SERVICES_SCROLL_SCRUB = 1.25;

/** Duration of every exit / enter tween (copy + paired pic use the same value) */
export const T_DUR = 0.42;

/** Idle before first beat */
export const T_HOLD_1 = 0.2;

/**
 * Beat 1→2: copy1 + pic1 out together; copy2 in same beat (pic2/mid revealed as front leaves).
 */
export const T_EXIT_1_AT = 0.2;
export const T_ENTER_2_AT = T_EXIT_1_AT;

/** After copy2 has entered — pause before copy2 + pic2 exit */
export const T_GAP_AFTER_ENTER = 0.18;

export const T_EXIT_2_AT = T_EXIT_1_AT + T_DUR + T_GAP_AFTER_ENTER;

/** Copy3 enters the same beat as copy2 + pic2 exit (mirrors beat 1→2). */
export const T_ENTER_3_AT = T_EXIT_2_AT;

/** Extra hold after slide 3 — absorbs removed stagger so pin scroll length stays even */
export const T_HOLD_3_TAIL = 1.02;
export const T_END = T_ENTER_3_AT + T_DUR + T_HOLD_3_TAIL;

export const SERVICES_TIMELINE_DURATION = T_END;

export const ACTIVE_INDEX_2 = (T_EXIT_1_AT + T_DUR * 0.5) / T_END;
export const ACTIVE_INDEX_3 = T_ENTER_3_AT / T_END;

export const T_HOLD_3_DUR = T_END - (T_ENTER_3_AT + T_DUR);
export const T_HOLD_3_AT = T_ENTER_3_AT + T_DUR;