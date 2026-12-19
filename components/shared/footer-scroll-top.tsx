"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useCallback } from "react";

import { cn } from "@/lib/utils";

type FooterScrollTopProps = {
  arrowSrc: string;
  className?: string;
};

export function FooterScrollTop({
  arrowSrc,
  className,
}: FooterScrollTopProps) {
  const reduceMotion = useReducedMotion();

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <motion.button
      type="button"
      aria-label="Back to top"
      className={cn(
        "footer-scroll-top-button absolute left-1/2 z-20 flex -translate-x-1/2 overflow-hidden bg-black",
        "items-center justify-center",
        "max-lg:size-12 max-lg:rounded-full max-lg:p-3 max-lg:top-[-18px]",
        className,
      )}
      onClick={scrollToTop}
      whileTap={
        reduceMotion ? undefined : { y: -5, transition: { duration: 0.2 } }
      }
    >
      <motion.span
        className="footer-scroll-top-arrow relative z-[1] shrink-0 max-lg:size-6 lg:size-8"
        animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 1.35,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        <Image
          src={arrowSrc}
          alt=""
          width={28}
          height={28}
          className="block size-full max-w-none"
        />
      </motion.span>
    </motion.button>
  );
}