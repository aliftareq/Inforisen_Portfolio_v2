"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

const viewport = { once: true, amount: 0.12, margin: "0px 0px -4% 0px" } as const;

export function careersSectionRevealMotion(reduceMotion: boolean, delay = 0) {
  if (reduceMotion) {
    return {
      initial: false as const,
      viewport,
    };
  }

  return {
    initial: { opacity: 0, y: 52, scale: 0.98 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport,
    transition: { duration: 1.05, delay, ease: easeOut },
  };
}

type CareersSectionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Careers body sections — hero-style rise on scroll (wrapper; not for absolute décor) */
export function CareersSectionReveal({
  children,
  className,
  delay = 0,
}: CareersSectionRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      {...careersSectionRevealMotion(reduceMotion ?? false, delay)}
    >
      {children}
    </motion.div>
  );
}