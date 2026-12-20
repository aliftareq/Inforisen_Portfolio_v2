"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

type BottomNavMenuIconProps = {
  className?: string;
  open?: boolean;
};

export function BottomNavMenuIcon({
  open = false,
  className,
}: BottomNavMenuIconProps) {
  const reduce = useReducedMotion();
  const t = reduce
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };
  const line =
    "absolute left-1/2 top-1/2 -ml-[9px] -mt-[0.75px] h-[1.5px] w-[18px] rounded-full bg-current";

  return (
    <span
      aria-hidden
      className={cn("relative block size-6 shrink-0 text-[#202020]", className)}
    >
      <motion.span
        className={line}
        initial={false}
        animate={open ? { y: 0, rotate: 45 } : { y: -5.5, rotate: 0 }}
        transition={t}
      />
      <motion.span
        className={line}
        initial={false}
        animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.3 : 1 }}
        transition={reduce ? t : { duration: 0.16 }}
      />
      <motion.span
        className={line}
        initial={false}
        animate={open ? { y: 0, rotate: -45 } : { y: 5.5, rotate: 0 }}
        transition={t}
      />
    </span>
  );
}