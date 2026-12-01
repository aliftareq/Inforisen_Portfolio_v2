"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

type HeroRiseInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
};

/** Center hero copy + CTA — rises from inside the background */
export function HeroRiseIn({
  children,
  className,
  delay = 0.28,
  duration = 1.05,
  distance = 52,
}: HeroRiseInProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: distance,
              scale: 0.98,
              filter: "blur(10px)",
            }
      }
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      transition={{
        duration,
        delay,
        ease: easeOut,
      }}
    >
      {children}
    </motion.div>
  );
}

type HeroVisionRiseProps = {
  children: ReactNode;
  className?: string;
};

/** VISION word — slow sunrise-style rise through the white fade */
export function HeroVisionRise({ children, className }: HeroVisionRiseProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 120,
              scale: 0.98,
            }
      }
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        duration: 1.45,
        delay: 0.62,
        ease: easeOut,
      }}
    >
      {children}
    </motion.div>
  );
}