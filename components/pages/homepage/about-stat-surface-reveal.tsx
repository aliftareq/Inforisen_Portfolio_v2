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
import {
  ABOUT_STATS_FADE_END,
  ABOUT_STATS_FADE_START,
} from "@/lib/home/about-stat-reveal";
import type { AboutStat } from "@/types/home/about";
import { cn } from "@/lib/utils";

const SURFACE_RISE_PX = 92;

type AboutStatSurfaceRevealProps = {
  stat: AboutStat;
  revealStart: number;
  revealEnd: number;
  className?: string;
};

function easeSurface(linear: number) {
  return 1 - (1 - linear) ** 2.05;
}

function useStatSurfaceMotion(revealStart: number, revealEnd: number) {
  const reduceMotion = useReducedMotion();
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
    return easeSurface(linear);
  });

  const fadeExpand = useTransform(scrollYProgress, (raw) => {
    if (reduceMotion) return 0;
    if (!pin) return 0;
    return segmentScrollProgress(raw, ABOUT_STATS_FADE_START, ABOUT_STATS_FADE_END);
  });

  const opacity: MotionValue<number> = useTransform(
    [progress, fadeExpand],
    (values) => {
      const reveal = typeof values[0] === "number" ? values[0] : 0;
      const dim = typeof values[1] === "number" ? values[1] : 0;
      return reveal * (1 - dim * 0.92);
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
    ["rgba(0,0,0,0.1)", "rgba(0,0,0,0.4)"],
  );
  const labelColor = useTransform(
    progress,
    [0, 1],
    ["rgba(0,0,0,0.22)", "rgba(0,0,0,1)"],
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
        <p className="text-[64px] leading-[0.9] font-[510] text-black/40">
          {stat.value}
        </p>
        <p className="max-w-[12rem] text-base leading-[1.35] font-[510] text-black">
          {stat.label}
        </p>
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
      <motion.p
        className="text-[64px] leading-[0.9] font-[510]"
        style={{ color: valueColor }}
      >
        {stat.value}
      </motion.p>
      <motion.p
        className="max-w-[12rem] text-base leading-[1.35] font-[510]"
        style={{ color: labelColor }}
      >
        {stat.label}
      </motion.p>
    </motion.div>
  );
}