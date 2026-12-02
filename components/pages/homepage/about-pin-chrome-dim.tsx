"use client";

import { motion, useTransform } from "motion/react";
import type { ReactNode } from "react";

import { useAboutPhotoGrow } from "@/providers/about-photo-grow";
import { ABOUT_CHROME_FADE_COMPLETE_AT_GROW } from "@/lib/home/about-stat-reveal";
import { cn } from "@/lib/utils";

type AboutPinChromeDimProps = {
  children: ReactNode;
  className?: string;
};

export function AboutPinChromeDim({
  children,
  className,
}: AboutPinChromeDimProps) {
  const { chromeOpacity, grow, reduceMotion } = useAboutPhotoGrow();

  const pointerEvents = useTransform(grow, (g) =>
    g >= ABOUT_CHROME_FADE_COMPLETE_AT_GROW * 0.15 ? "none" : "auto",
  );

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("will-change-[opacity]", className)}
      style={{ opacity: chromeOpacity, pointerEvents }}
    >
      {children}
    </motion.div>
  );
}