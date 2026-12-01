"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const easeInOut = [0.22, 1, 0.36, 1] as const;

type FadeSlideInProps = {
  children: ReactNode;
  className?: string;
  direction?: "left" | "right";
  delay?: number;
  duration?: number;
  distance?: number;
};

export function FadeSlideIn({
  children,
  className,
  direction = "left",
  delay = 0,
  duration = 0.85,
  distance = 48,
}: FadeSlideInProps) {
  const reduceMotion = useReducedMotion();
  const offset = direction === "left" ? -distance : distance;

  return (
    <motion.div
      className={cn(className)}
      initial={reduceMotion ? false : { opacity: 0, x: offset }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration,
        delay,
        ease: easeInOut,
      }}
    >
      {children}
    </motion.div>
  );
}