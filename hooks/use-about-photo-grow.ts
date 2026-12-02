"use client";

import type { MotionValue } from "motion/react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";

import {
  segmentScrollProgress,
  useSectionScrollPin,
  useSectionScrollRef,
} from "@/components/shared/section-scroll-meta";
import {
  ABOUT_CHROME_FADE_COMPLETE_AT_GROW,
  ABOUT_PHOTO_EMERGE_START,
  ABOUT_PHOTO_EXPAND_END,
  ABOUT_PIN_OVERLAY_FADE_END,
  ABOUT_PIN_OVERLAY_FADE_START,
} from "@/lib/home/about-stat-reveal";

export type AboutPhotoGrowValue = {
  growLinear: MotionValue<number>;
  grow: MotionValue<number>;
  photoOpacity: MotionValue<number>;
  chromeOpacity: MotionValue<number>;
  pinReleaseOpacity: MotionValue<number>;
  reduceMotion: boolean | null;
};

export function easeAboutPhotoGrow(linear: number) {
  const t = Math.min(1, Math.max(0, linear));
  return t * t * (3 - 2 * t);
}

export function useAboutPhotoGrowMotion(): AboutPhotoGrowValue {
  const reduceMotion = useReducedMotion();
  const sectionRef = useSectionScrollRef();
  const pin = useSectionScrollPin();

  const { scrollYProgress } = useScroll({
    target: sectionRef ?? undefined,
    offset: pin
      ? ["start start", "end start"]
      : ["start 0.75", "start 0.35"],
  });

  const growLinear = useTransform(scrollYProgress, (raw) => {
    if (reduceMotion) return 1;
    if (!pin) return 0;
    if (raw < ABOUT_PHOTO_EMERGE_START) return 0;
    return segmentScrollProgress(
      raw,
      ABOUT_PHOTO_EMERGE_START,
      ABOUT_PHOTO_EXPAND_END,
    );
  });

  const grow = useTransform(growLinear, (v) => easeAboutPhotoGrow(v));

  const photoOpacity = useTransform(grow, (g) => 0.1 + 0.9 * g);

  /**
   * Chrome completes fade in the first segment of grow so stats/copy vanish
   * before the clip horizontally overlaps the columns; box keeps growing after.
   */
  const chromeOpacity = useTransform(grow, (g) => {
    if (g <= 0) return 1;
    const t = Math.min(1, g / ABOUT_CHROME_FADE_COMPLETE_AT_GROW);
    return 1 - easeAboutPhotoGrow(t);
  });

  /** Body-portaled fullscreen clip: fade out near end of pin so next section can enter view. */
  const pinReleaseOpacity = useTransform(scrollYProgress, (raw) => {
    if (reduceMotion) return 1;
    if (!pin) return 1;
    if (raw < ABOUT_PIN_OVERLAY_FADE_START) return 1;
    if (raw >= ABOUT_PIN_OVERLAY_FADE_END) return 0;
    const linear = segmentScrollProgress(
      raw,
      ABOUT_PIN_OVERLAY_FADE_START,
      ABOUT_PIN_OVERLAY_FADE_END,
    );
    return 1 - easeAboutPhotoGrow(linear);
  });

  return {
    growLinear,
    grow,
    photoOpacity,
    chromeOpacity,
    pinReleaseOpacity,
    reduceMotion,
  };
}