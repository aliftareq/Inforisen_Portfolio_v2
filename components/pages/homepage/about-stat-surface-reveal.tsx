"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

import {
  segmentScrollProgress,
  useSectionScrollPin,
  useSectionScrollRef,
} from "@/components/shared/section-scroll-meta";
import { useAboutPhotoGrow } from "@/providers/about-photo-grow";
import type { AboutStat } from "@/types/home/about";
import { cn } from "@/lib/utils";

const SURFACE_RISE_PX = 92;
/** Figma 25633:3151 — value + label animate from muted to final hex (avoid rgba interpolation). */
const STAT_VALUE_RISE = "#888e9c";
const STAT_VALUE_SETTLED = "#000000";
const STAT_LABEL_RISE = "#888e9c";
const STAT_LABEL_SETTLED = "#222e48";

/** Figma 26086:32183 / I26086:32183;25633:3151 */
const statValueClassName =
  "font-sans text-[64px] leading-[0.9] font-headline tracking-[-0.64px]";
const statLabelClassName =
  "font-sans max-w-[12rem] text-base leading-[1.35] font-headline text-n700";

type AboutStatSurfaceRevealProps = {
  stat: AboutStat;
  revealStart: number;
  revealEnd: number;
  className?: string;
};

function easeSmoothstep(linear: number) {
  const t = Math.min(1, Math.max(0, linear));
  return t * t * (3 - 2 * t);
}

function useStatSurfaceMotion(revealStart: number, revealEnd: number) {
  const reduceMotion = useReducedMotion();
  const { chromeOpacity } = useAboutPhotoGrow();
  const sectionRef = useSectionScrollRef();
  const pin = useSectionScrollPin();

  const { scrollYProgress } = useScroll({
    target: sectionRef ?? undefined,
    offset: pin
      ? ["start start", "end start"]
      : ["start 0.75", "start 0.35"],
  });

  const progress = useTransform(scrollYProgress, (raw) => {
    if (reduceMotion) return 1;
    if (!pin) return Math.min(1, Math.max(0, raw));
    const linear = segmentScrollProgress(raw, revealStart, revealEnd);
    return easeSmoothstep(linear);
  });

  /** Snap visible once reveal begins — stay gray at bottom, no opacity fade-in. */
  const revealOpacity: MotionValue<number> = useTransform(
    progress,
    (p): number => (p <= 0 ? 0 : 1),
  );
  const opacity: MotionValue<number> = useTransform(
    [revealOpacity, chromeOpacity],
    (values) => {
      const reveal = typeof values[0] === "number" ? values[0] : 0;
      const chrome = typeof values[1] === "number" ? values[1] : 1;
      return reveal * chrome;
    },
  );
  const y: MotionValue<number> = useTransform(
    progress,
    [0, 1],
    [SURFACE_RISE_PX, 0],
  );
  const valueColor = useTransform(
    progress,
    [0, 1],
    [STAT_VALUE_RISE, STAT_VALUE_SETTLED],
  );
  const labelColor = useTransform(
    progress,
    [0, 1],
    [STAT_LABEL_RISE, STAT_LABEL_SETTLED],
  );

  return {
    reduceMotion,
    opacity,
    y,
    valueColor,
    labelColor,
  };
}

export function AboutStatSurfaceReveal({
  stat,
  revealStart,
  revealEnd,
  className,
}: AboutStatSurfaceRevealProps) {
  const { reduceMotion, opacity, y, valueColor, labelColor } =
    useStatSurfaceMotion(revealStart, revealEnd);

  if (reduceMotion) {
    return (
      <div
        className={cn(
          "flex flex-col items-center gap-4 text-center",
          className,
        )}
      >
        <p className={cn(statValueClassName, "text-black")}>{stat.value}</p>
        <p className={statLabelClassName}>{stat.label}</p>
      </div>
    );
  }

  return (
    <motion.div
      className={cn(
        "flex flex-col items-center gap-4 text-center will-change-transform",
        className,
      )}
      style={{ opacity, y }}
    >
      <motion.p className={statValueClassName} style={{ color: valueColor }}>
        {stat.value}
      </motion.p>
      <motion.p className={statLabelClassName} style={{ color: labelColor }}>
        {stat.label}
      </motion.p>
    </motion.div>
  );
}