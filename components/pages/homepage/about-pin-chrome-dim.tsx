"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useAboutPhotoGrow } from "@/hooks/use-about-photo-grow";
import { cn } from "@/lib/utils";

type AboutPinChromeDimProps = {
  children: ReactNode;
  className?: string;
};

export function AboutPinChromeDim({
  children,
  className,
}: AboutPinChromeDimProps) {
  const { chromeOpacity, reduceMotion } = useAboutPhotoGrow();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("will-change-[opacity]", className)}
      style={{ opacity: chromeOpacity }}
    >
      {children}
    </motion.div>
  );
}