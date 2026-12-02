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
  ABOUT_PHOTO_EMERGE_END,
  ABOUT_PHOTO_EMERGE_START,
  ABOUT_PHOTO_EXPAND_END,
  ABOUT_PHOTO_EXPAND_START,
} from "@/lib/home/about-stat-reveal";
import { cn } from "@/lib/utils";

/** Emerge scale at center of stat gap (not surfacing from behind). */
const EMERGE_SCALE_START = 0.22;

type Rect = { top: number; left: number; width: number; height: number };

type AboutTeamPhotoExpandProps = {
  src: string;
  alt: string;
  className?: string;
};

/** smoothstep — slow start & end, no sudden zoom burst */
function easeExpand(linear: number) {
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
  const expandOriginRef = useRef<Rect | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef ?? undefined,
    offset: pin
      ? ["start start", "end start"]
      : ["start 0.75", "start 0.35"],
  });

  const emergeLinear = useTransform(scrollYProgress, (raw) => {
    if (reduceMotion) return 1;
    if (!pin) return 0;
    if (raw < ABOUT_PHOTO_EMERGE_START) return 0;
    return segmentScrollProgress(
      raw,
      ABOUT_PHOTO_EMERGE_START,
      ABOUT_PHOTO_EMERGE_END,
    );
  });

  const emerge = useTransform(emergeLinear, (v) => easeExpand(v));

  const expandLinear = useTransform(scrollYProgress, (raw) => {
    if (reduceMotion) return 0;
    if (!pin) return 0;
    return segmentScrollProgress(raw, ABOUT_PHOTO_EXPAND_START, ABOUT_PHOTO_EXPAND_END);
  });

  const expand = useTransform(expandLinear, (v) => easeExpand(v));

  const opacity = useTransform(emergeLinear, (v) => {
    if (v <= 0) return 0;
    return Math.min(1, 0.35 + easeExpand(v) * 0.65);
  });
  const emergeScale = useTransform(emerge, [0, 1], [EMERGE_SCALE_START, 1]);
  const scale = useTransform([emergeScale, expand], (values) => {
    const s = typeof values[0] === "number" ? values[0] : 1;
    const ex = typeof values[1] === "number" ? values[1] : 0;
    if (ex > 0.001) return 1;
    return s;
  });

  const readAnchorRect = (): Rect | null => {
    if (typeof document === "undefined") return null;
    const anchor = anchorRef.current;
    if (!anchor) return null;
    const r = anchor.getBoundingClientRect();
    return { top: r.top, left: r.left, width: r.width, height: r.height };
  };

  const top = useTransform(expand, (t) => {
    const current = readAnchorRect();
    if (t <= 0) {
      expandOriginRef.current = null;
      return current?.top ?? 0;
    }
    if (!expandOriginRef.current) {
      expandOriginRef.current = current;
    }
    const s = expandOriginRef.current ?? current ?? { top: 0, left: 0, width: 300, height: 140 };
    return s.top + (0 - s.top) * t;
  });

  const left = useTransform(expand, (t) => {
    if (t <= 0) return readAnchorRect()?.left ?? 0;
    const s = expandOriginRef.current ?? readAnchorRect();
    if (!s) return 0;
    return s.left + (0 - s.left) * t;
  });

  const width = useTransform(expand, (t) => {
    const fullW = viewportSize().width;
    if (t <= 0) return readAnchorRect()?.width ?? 300;
    const s = expandOriginRef.current ?? readAnchorRect();
    if (!s) return 300;
    return s.width + (fullW - s.width) * t;
  });

  const height = useTransform(expand, (t) => {
    const fullH = viewportSize().height;
    if (t <= 0) return readAnchorRect()?.height ?? 140;
    const s = expandOriginRef.current ?? readAnchorRect();
    if (!s) return 140;
    return s.height + (fullH - s.height) * t;
  });

  const borderRadius = useTransform(expand, [0, 1], [16, 0]);
  /** Visible in the stat gap while emerging; rises on top near fullscreen. */
  const zIndex = useTransform(expand, [0, 0.72, 0.92, 1], [16, 18, 28, 50]);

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
          scale,
          transformOrigin: "center center",
          borderRadius,
          zIndex,
        }}
      >
        <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
    </>
  );
}