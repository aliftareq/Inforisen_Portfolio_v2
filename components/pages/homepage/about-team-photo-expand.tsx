"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

import {
  segmentScrollProgress,
  useSectionScrollPin,
  useSectionScrollRef,
} from "@/components/shared/section-scroll-meta";
import {
  ABOUT_PHOTO_EMERGE_START,
  ABOUT_PHOTO_EXPAND_END,
} from "@/lib/home/about-stat-reveal";
import { cn } from "@/lib/utils";

const EMERGE_SCALE_START = 0.22;

type Rect = { top: number; left: number; width: number; height: number };

type AboutTeamPhotoExpandProps = {
  src: string;
  alt: string;
  className?: string;
};

/** Same easing for the whole grow — gap → fullscreen. */
function easeGrow(linear: number) {
  const t = Math.min(1, Math.max(0, linear));
  return t * t * (3 - 2 * t);
}

function viewportSize() {
  if (typeof window === "undefined") {
    return { width: 1280, height: 720 };
  }
  return { width: window.innerWidth, height: window.innerHeight };
}

export function AboutTeamPhotoExpand({
  src,
  alt,
  className,
}: AboutTeamPhotoExpandProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useSectionScrollRef();
  const pin = useSectionScrollPin();
  const anchorRef = useRef<HTMLDivElement>(null);
  const growCenterRef = useRef<{ cx: number; cy: number } | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef ?? undefined,
    offset: pin
      ? ["start start", "end start"]
      : ["start 0.75", "start 0.35"],
  });

  const growLinear = useTransform(scrollYProgress, (raw) => {
    if (reduceMotion) return 1;
    if (!pin) return 0;
    if (raw < ABOUT_PHOTO_EMERGE_START) return 0;
    return segmentScrollProgress(
      raw,
      ABOUT_PHOTO_EMERGE_START,
      ABOUT_PHOTO_EXPAND_END,
    );
  });

  const grow = useTransform(growLinear, (v) => easeGrow(v));

  const readAnchorRect = (): Rect | null => {
    if (typeof document === "undefined") return null;
    const anchor = anchorRef.current;
    if (!anchor) return null;
    const r = anchor.getBoundingClientRect();
    return { top: r.top, left: r.left, width: r.width, height: r.height };
  };

  const resolveGrowCenter = () => {
    if (!growCenterRef.current) {
      const anchor = readAnchorRect();
      if (anchor) {
        growCenterRef.current = {
          cx: anchor.left + anchor.width / 2,
          cy: anchor.top + anchor.height / 2,
        };
      }
    }
    const { width: vw, height: vh } = viewportSize();
    return growCenterRef.current ?? { cx: vw / 2, cy: vh / 2 };
  };

  const opacity = useTransform(growLinear, (v) => {
    if (v <= 0) return 0;
    return Math.min(1, 0.35 + easeGrow(v) * 0.65);
  });

  const width = useTransform(grow, (g) => {
    const { width: vw } = viewportSize();
    const compactW = readAnchorRect()?.width ?? 300;
    const tinyW = compactW * EMERGE_SCALE_START;
    return tinyW + (vw - tinyW) * g;
  });

  const height = useTransform(grow, (g) => {
    const { height: vh } = viewportSize();
    const compactH = readAnchorRect()?.height ?? 140;
    const tinyH = compactH * EMERGE_SCALE_START;
    return tinyH + (vh - tinyH) * g;
  });

  const top = useTransform([grow, height, growLinear], (values) => {
    const g = typeof values[0] === "number" ? values[0] : 0;
    const h = typeof values[1] === "number" ? values[1] : 0;
    const linear = typeof values[2] === "number" ? values[2] : 0;
    if (linear <= 0) {
      growCenterRef.current = null;
      return 0;
    }
    const { cy } = resolveGrowCenter();
    const centeredTop = cy - h / 2;
    if (g >= 1) return 0;
    const snap = Math.max(0, (g - 0.96) / 0.04);
    return centeredTop + (0 - centeredTop) * snap;
  });

  const left = useTransform([grow, width, growLinear], (values) => {
    const g = typeof values[0] === "number" ? values[0] : 0;
    const w = typeof values[1] === "number" ? values[1] : 0;
    const linear = typeof values[2] === "number" ? values[2] : 0;
    if (linear <= 0) {
      growCenterRef.current = null;
      return 0;
    }
    const { cx } = resolveGrowCenter();
    const centeredLeft = cx - w / 2;
    if (g >= 1) return 0;
    const snap = Math.max(0, (g - 0.96) / 0.04);
    return centeredLeft + (0 - centeredLeft) * snap;
  });

  const borderRadius = useTransform(grow, (g) => 16 * (1 - g));
  const zIndex = useTransform(grow, [0, 0.35, 0.85, 1], [16, 18, 28, 50]);

  if (reduceMotion) {
    return (
      <div
        className={cn(
          "relative mx-auto h-[140px] w-full max-w-[300px] shrink-0 overflow-hidden rounded-2xl xl:max-w-[300px]",
          className,
        )}
      >
        <Image src={src} alt={alt} fill sizes="300px" className="object-cover" />
      </div>
    );
  }

  return (
    <>
      <div
        ref={anchorRef}
        className={cn(
          "relative z-[15] mx-auto h-[140px] w-full max-w-[300px] shrink-0 xl:max-w-[300px]",
          className,
        )}
        aria-hidden
      />

      <motion.div
        className="pointer-events-none overflow-hidden bg-neutral-200"
        style={{
          position: "fixed",
          top,
          left,
          width,
          height,
          opacity,
          borderRadius,
          zIndex,
        }}
      >
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
    </>
  );
}