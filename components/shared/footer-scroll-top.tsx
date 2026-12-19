"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useCallback, useEffect } from "react";

import { cn } from "@/lib/utils";

type FooterScrollTopProps = {
  arrowSrc: string;
  dotSrc: string;
  className?: string;
};

function readScrollProgress() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;
  if (scrollable <= 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / scrollable));
}

export function FooterScrollTop({
  arrowSrc,
  dotSrc,
  className,
}: FooterScrollTopProps) {
  const reduceMotion = useReducedMotion();
  const progress = useMotionValue(0);

  const orbitPx = 18;
  const dotX = useTransform(progress, (p) => {
    const angle = p * Math.PI * 2 - Math.PI / 2;
    return Math.cos(angle) * orbitPx;
  });
  const dotY = useTransform(progress, (p) => {
    const angle = p * Math.PI * 2 - Math.PI / 2;
    return Math.sin(angle) * orbitPx;
  });

  const ringRadius = 44;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = useTransform(
    progress,
    (p) => ringCircumference * (1 - p),
  );

  useEffect(() => {
    const update = () => progress.set(readScrollProgress());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [progress]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <motion.button
      type="button"
      aria-label="Back to top"
      className={cn(
        "absolute left-1/2 z-20 flex -translate-x-1/2 bg-black",
        "items-center justify-center lg:items-start",
        "size-[clamp(3rem,calc(64px*100cqw/1880px),4rem)]",
        "rounded-[clamp(1.5rem,calc(32px*100cqw/1880px),2rem)]",
        "lg:rounded-[clamp(24px,calc(32px*100cqw/1880px),32px)]",
        "p-[clamp(0.75rem,calc(17.778px*100cqw/1880px),1.125rem)]",
        "lg:p-[clamp(0.75rem,calc(17.778px*100cqw/1880px),18px)]",
        "top-[min(calc(-49px*100cqw/1880px),-1.125rem)]",
        "lg:top-[-1.125rem]",
        className,
      )}
      onClick={scrollToTop}
      whileTap={
        reduceMotion ? undefined : { y: -5, transition: { duration: 0.2 } }
      }
    >
      <svg
        className="pointer-events-none absolute inset-[8%] size-[84%] -rotate-90"
        viewBox="0 0 100 100"
        aria-hidden
      >
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="2.5"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={ringCircumference}
          style={{ strokeDashoffset: ringOffset }}
        />
      </svg>

      <motion.span
        className="relative z-[1] size-[clamp(1.5rem,calc(28.444px*100cqw/1880px),1.78125rem)] shrink-0 lg:size-[clamp(1.5rem,calc(28.444px*100cqw/1880px),28.5px)]"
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

      <motion.span
        className={cn(
          "pointer-events-none absolute left-1/2 top-1/2 z-[2]",
          "size-[clamp(5px,calc(7.111px*100cqw/1880px),7.2px)]",
          "-translate-x-1/2 -translate-y-1/2",
        )}
        style={{ x: dotX, y: dotY }}
      >
        <Image
          src={dotSrc}
          alt=""
          width={7}
          height={7}
          className="block size-full max-w-none"
        />
      </motion.span>
    </motion.button>
  );
}