"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";

import {
  segmentScrollProgress,
  useSectionScrollPin,
  useSectionScrollRef,
} from "@/components/shared/section-scroll-meta";
import {
  ABOUT_PHOTO_EMERGE_START,
  ABOUT_PHOTO_EXPAND_END,
} from "@/lib/home/about-stat-reveal";

export function easeAboutPhotoGrow(linear: number) {
  const t = Math.min(1, Math.max(0, linear));
  return t * t * (3 - 2 * t);
}

export function useAboutPhotoGrow() {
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

  const chromeOpacity = useTransform(growLinear, (linear) => {
    if (linear <= 0) return 1;
    return 1 - easeAboutPhotoGrow(linear);
  });

  return { growLinear, grow, photoOpacity, chromeOpacity, reduceMotion };
}