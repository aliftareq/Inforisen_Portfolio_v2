"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";

import {
  segmentScrollProgress,
  useSectionScrollPin,
  useSectionScrollRef,
} from "@/components/shared/section-scroll-meta";
import {
  ABOUT_STATS_SLIDE_END,
  ABOUT_STATS_SLIDE_OFFSET_PX,
  ABOUT_STATS_SLIDE_START,
} from "@/lib/home/about-stat-reveal";
import { useAboutPhotoGrow } from "@/providers/about-photo-grow";
import { cn } from "@/lib/utils";

type AboutStatsColumnSlideProps = {
  children: ReactNode;
  direction: "left" | "right";
  className?: string;
};

function easeSmoothstep(linear: number) {
  const t = Math.min(1, Math.max(0, linear));
  return t * t * (3 - 2 * t);
}

export function AboutStatsColumnSlide({
  children,
  direction,
  className,
}: AboutStatsColumnSlideProps) {
  const reduceMotion = useReducedMotion();
  const { growLinear } = useAboutPhotoGrow();
  const sectionRef = useSectionScrollRef();
  const pin = useSectionScrollPin();

  const { scrollYProgress } = useScroll({
    target: sectionRef ?? undefined,
    offset: pin
      ? ["start start", "end start"]
      : ["start 0.75", "start 0.35"],
  });

  const inwardX =
    direction === "left"
      ? ABOUT_STATS_SLIDE_OFFSET_PX
      : -ABOUT_STATS_SLIDE_OFFSET_PX;

  const x = useTransform(scrollYProgress, (raw) => {
    if (reduceMotion) return 0;
    if (!pin) return 0;
    if (raw < ABOUT_STATS_SLIDE_START) return inwardX;
    if (raw >= ABOUT_STATS_SLIDE_END) return 0;
    const linear = segmentScrollProgress(
      raw,
      ABOUT_STATS_SLIDE_START,
      ABOUT_STATS_SLIDE_END,
    );
    return inwardX * (1 - easeSmoothstep(linear));
  });

  const zIndex = useTransform(growLinear, (linear) => (linear > 0 ? 1 : 20));

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("relative will-change-transform", className)}
      style={{ x, zIndex }}
    >
      {children}
    </motion.div>
  );
}