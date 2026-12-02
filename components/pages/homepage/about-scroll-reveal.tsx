"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";

import {
  segmentScrollProgress,
  useSectionScrollPin,
  useSectionScrollRef,
} from "@/components/shared/section-scroll-meta";

type AboutScrollRevealProps = {
  children: ReactNode;
  className?: string;
  /** Segment of pinned section progress when fade-in begins (0–1). */
  revealStart?: number;
  /** Segment of pinned section progress when fade-in completes (0–1). */
  revealEnd?: number;
  /** Vertical travel while fading in (px). */
  risePx?: number;
};

export function AboutScrollReveal({
  children,
  className,
  revealStart = 0.5,
  revealEnd = 0.72,
  risePx = 24,
}: AboutScrollRevealProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useSectionScrollRef();
  const pin = useSectionScrollPin();

  const { scrollYProgress } = useScroll({
    target: sectionRef ?? undefined,
    offset: pin
      ? ["start start", "end start"]
      : ["start 0.75", "start 0.35"],
  });

  const opacity = useTransform(scrollYProgress, (value) => {
    if (reduceMotion) return 1;
    if (!pin) return Math.min(1, Math.max(0, value));
    return segmentScrollProgress(value, revealStart, revealEnd);
  });

  const y = useTransform(opacity, [0, 1], [risePx, 0]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}