"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useAboutPhotoGrow } from "@/providers/about-photo-grow";
import { ABOUT_VIDEO_GROW_Z_INDEX } from "@/lib/home/about-stat-reveal";
import { cn } from "@/lib/utils";

const EMERGE_SCALE_START = 0.22;

type Rect = { top: number; left: number; width: number; height: number };

type AboutTeamPhotoExpandProps = {
  videoSrc: string;
  posterSrc: string;
  alt: string;
  className?: string;
};

function viewportSize() {
  if (typeof window === "undefined") {
    return { width: 1280, height: 720 };
  }
  return { width: window.innerWidth, height: window.innerHeight };
}

export function AboutTeamPhotoExpand({
  videoSrc,
  posterSrc,
  alt,
  className,
}: AboutTeamPhotoExpandProps) {
  const { grow, growLinear, pinReleaseOpacity, reduceMotion } =
    useAboutPhotoGrow();
  const [showPortalOverlay, setShowPortalOverlay] = useState(false);
  const [overlayRoot, setOverlayRoot] = useState<HTMLElement | null>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const growCenterRef = useRef<{ cx: number; cy: number } | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setOverlayRoot(document.body);
  }, []);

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

  /** Growing viewport window — video stays fixed fullscreen behind this clip. */
  const layoutFromGrow = (g: number, linear: number) => {
    if (linear <= 0) {
      growCenterRef.current = null;
      return { top: 0, left: 0, width: 0, height: 0 };
    }

    const { width: vw, height: vh } = viewportSize();

    if (g >= 1) {
      return { top: 0, left: 0, width: vw, height: vh };
    }

    const { cx, cy } = resolveGrowCenter();
    const anchor = readAnchorRect();
    const compactW = anchor?.width ?? 300;
    const compactH = anchor?.height ?? 140;
    const halfWStart = (compactW * EMERGE_SCALE_START) / 2;
    const halfHStart = (compactH * EMERGE_SCALE_START) / 2;
    const halfWEnd = Math.max(cx, vw - cx);
    const halfHEnd = Math.max(cy, vh - cy);
    const halfW = halfWStart + (halfWEnd - halfWStart) * g;
    const halfH = halfHStart + (halfHEnd - halfHStart) * g;

    return {
      top: cy - halfH,
      left: cx - halfW,
      width: halfW * 2,
      height: halfH * 2,
    };
  };

  const syncVideoPlayback = (linear: number) => {
    const el = videoRef.current;
    if (!el) return;
    if (linear <= 0) {
      el.pause();
      el.currentTime = 0;
      return;
    }
    void el.play().catch(() => undefined);
  };

  useMotionValueEvent(growLinear, "change", syncVideoPlayback);

  useMotionValueEvent(pinReleaseOpacity, "change", (release) => {
    if (release <= 0) {
      syncVideoPlayback(0);
    } else if (growLinear.get() > 0) {
      syncVideoPlayback(growLinear.get());
    }
  });

  const syncPortalVisibility = () => {
    setShowPortalOverlay(
      growLinear.get() > 0 && pinReleaseOpacity.get() > 0,
    );
  };

  useMotionValueEvent(growLinear, "change", syncPortalVisibility);
  useMotionValueEvent(pinReleaseOpacity, "change", syncPortalVisibility);

  const opacity = useTransform(
    [growLinear, pinReleaseOpacity],
    (values) => {
      const linear = typeof values[0] === "number" ? values[0] : 0;
      const release = typeof values[1] === "number" ? values[1] : 1;
      if (linear <= 0) return 0;
      return release;
    },
  );

  const clipPath = useTransform([grow, growLinear], (values) => {
    const g = typeof values[0] === "number" ? values[0] : 0;
    const linear = typeof values[1] === "number" ? values[1] : 0;
    const { top, left, width, height } = layoutFromGrow(g, linear);
    if (width <= 0 || height <= 0) {
      return "inset(50% round 16px)";
    }
    const { width: vw, height: vh } = viewportSize();
    const right = Math.max(0, vw - left - width);
    const bottom = Math.max(0, vh - top - height);
    const radius = Math.max(0, 16 * (1 - g));
    return `inset(${top}px ${right}px ${bottom}px ${left}px round ${radius}px)`;
  });

  const zIndex = useTransform(growLinear, (linear) => {
    if (linear <= 0) return 15;
    return ABOUT_VIDEO_GROW_Z_INDEX;
  });

  if (reduceMotion) {
    return (
      <div
        className={cn(
          "relative mx-auto h-[140px] w-full max-w-[300px] shrink-0 overflow-hidden rounded-2xl xl:max-w-[300px]",
          className,
        )}
      >
        <Image src={posterSrc} alt={alt} fill sizes="300px" className="object-cover" />
      </div>
    );
  }

  const videoOverlay = (
    <motion.div
      className="pointer-events-none fixed inset-0 isolate"
      style={{
        opacity,
        clipPath,
        zIndex,
      }}
      aria-label={alt}
      role="img"
    >
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={posterSrc}
        className="fixed inset-0 size-full object-cover object-center"
        onLoadedData={() => syncVideoPlayback(growLinear.get())}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
    </motion.div>
  );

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

      {overlayRoot && showPortalOverlay
        ? createPortal(videoOverlay, overlayRoot)
        : null}
    </>
  );
}