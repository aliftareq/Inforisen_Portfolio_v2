"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const easeInOut = [0.22, 1, 0.36, 1] as const;

type HeroFeatureCardProps = {
  title: string;
  description: string;
  iconSrc: string;
  mirrored?: boolean;
  cardShapeSrc: string;
  slideFrom?: "left" | "right";
  className?: string;
};

export function HeroFeatureCard({
  title,
  description,
  iconSrc,
  mirrored,
  cardShapeSrc,
  slideFrom = "left",
  className,
}: HeroFeatureCardProps) {
  const reduceMotion = useReducedMotion();
  const offset = slideFrom === "left" ? -56 : 56;

  return (
    <div
      className={cn(
        "absolute top-0 size-[300.586px] overflow-hidden",
        className,
      )}
    >
      <motion.div
        className="relative size-full overflow-hidden"
        initial={reduceMotion ? false : { opacity: 0, x: offset }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.9,
          delay: 0.5,
          ease: easeInOut,
        }}
      >
      <div
        className={cn(
          "absolute left-1/2 top-0 flex h-[307.379px] w-[300.586px] -translate-x-1/2 items-center justify-center",
        )}
      >
        <div
          className={cn(
            mirrored
              ? "-scale-y-100 rotate-[179.89deg]"
              : "rotate-[0.11deg]",
          )}
        >
          <Image
            src={cardShapeSrc}
            alt=""
            width={300}
            height={307}
            className="h-[306.805px] w-[299.999px] max-w-none"
          />
        </div>
      </div>
      <div
        className={cn(
          "absolute top-[29.87px] size-[66px] overflow-hidden rounded-2xl bg-[#f6f6f6]",
          mirrored
            ? "right-[10.41px] top-[29.87px]"
            : "left-[10.29px] top-[34px]",
        )}
      >
        <Image
          src={iconSrc}
          alt=""
          width={45}
          height={45}
          className="absolute top-1/2 left-1/2 size-[45px] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover"
        />
      </div>
      {/* Figma 26086:33408 — title + body, 16px vertical gap */}
      <div
        className={cn(
          "absolute top-[131px] flex w-[248.929px] flex-col gap-4",
          mirrored ? "right-[26.19px] items-end text-right" : "left-[25.71px]",
        )}
      >
        <h3 className="whitespace-nowrap text-[28px] leading-[1.3] font-normal text-[#4e6988]">
          {title}
        </h3>
        <p className="max-w-full text-base leading-[1.2] text-[#56708b] opacity-80">
          {description}
        </p>
      </div>
      </motion.div>
    </div>
  );
}