"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useAboutPhotoGrow } from "@/providers/about-photo-grow";
import {
  ABOUT_VIDEO_GROW_Z_INDEX,
} from "@/lib/home/about-stat-reveal";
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
  const { grow, growLinear, photoOpacity, pinReleaseOpacity, reduceMotion } =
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

  const layoutFromGrow = (g: number, linear: number) => {
    if (linear <= 0) {
      growCenterRef.current = null;
      return { top: 0, left: 0, width: 0, height: 0 };
    }

    const { width: vw, height: vh } = viewportSize();

    /** Locked anchor drifts inside sticky pin — snap to true viewport at full grow. */
    if (g >= 0.985) {
      return { top: 0, left: 0, width: vw, height: vh };
    }

    const anchor = readAnchorRect();
    const compactW = anchor?.width ?? 300;
    const compactH = anchor?.height ?? 140;
    const anchorCx = anchor
      ? anchor.left + anchor.width / 2
      : resolveGrowCenter().cx;
    const anchorCy = anchor
      ? anchor.top + anchor.height / 2
      : resolveGrowCenter().cy;

    /** Ease expansion toward viewport center so the clip reaches all edges. */
    const cx = anchorCx + (vw / 2 - anchorCx) * g;
    const cy = anchorCy + (vh / 2 - anchorCy) * g;

    const halfWStart = (compactW * EMERGE_SCALE_START) / 2;
    const halfHStart = (compactH * EMERGE_SCALE_START) / 2;
    const halfWEnd = Math.max(cx, vw - cx);
    const halfHEnd = Math.max(cy, vh - cy);
    const halfW = halfWStart + (halfWEnd - halfWStart) * g;
    const halfH = halfHStart + (halfHEnd - halfHStart) * g;

    let top = cy - halfH;
    let left = cx - halfW;
    let width = halfW * 2;
    let height = halfH * 2;

    if (g >= 0.88) {
      const t = Math.min(1, (g - 0.88) / 0.12);
      const smooth = t * t * (3 - 2 * t);
      top = top * (1 - smooth);
      left = left * (1 - smooth);
      width = width + (vw - width) * smooth;
      height = height + (vh - height) * smooth;
    }

    return { top, left, width, height };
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
    [growLinear, photoOpacity, pinReleaseOpacity],
    (values) => {
      const linear = typeof values[0] === "number" ? values[0] : 0;
      if (linear <= 0) return 0;
      const photo = typeof values[1] === "number" ? values[1] : 0;
      const release = typeof values[2] === "number" ? values[2] : 1;
      return photo * release;
    },
  );

  const width = useTransform([grow, growLinear], (values) => {
    const g = typeof values[0] === "number" ? values[0] : 0;
    const linear = typeof values[1] === "number" ? values[1] : 0;
    return layoutFromGrow(g, linear).width;
  });

  const height = useTransform([grow, growLinear], (values) => {
    const g = typeof values[0] === "number" ? values[0] : 0;
    const linear = typeof values[1] === "number" ? values[1] : 0;
    return layoutFromGrow(g, linear).height;
  });

  const top = useTransform([grow, growLinear], (values) => {
    const g = typeof values[0] === "number" ? values[0] : 0;
    const linear = typeof values[1] === "number" ? values[1] : 0;
    return layoutFromGrow(g, linear).top;
  });

  const left = useTransform([grow, growLinear], (values) => {
    const g = typeof values[0] === "number" ? values[0] : 0;
    const linear = typeof values[1] === "number" ? values[1] : 0;
    return layoutFromGrow(g, linear).left;
  });

  const borderRadius = useTransform(grow, (g) => 16 * (1 - g));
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
      className="pointer-events-none isolate overflow-hidden bg-black"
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
      aria-label={alt}
      role="img"
    >
      <div className="absolute inset-0 size-full">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={posterSrc}
          className="size-full object-cover object-center"
          onLoadedData={() => syncVideoPlayback(growLinear.get())}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>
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