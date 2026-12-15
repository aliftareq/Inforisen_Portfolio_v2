"use client";

import Image from "next/image";
import { useCallback, useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion } from "motion/react";

import { ServicesWhyChooseStickyStack } from "@/components/pages/services/services-why-choose-sticky-stack";
import { WHY_CHOOSE_STICKY_TOP } from "@/lib/stacking-cards/constants";
import type { ServicesWhyChooseItem } from "@/types/services/page";

const MEETING_IMAGE_HEIGHT_PX = 420;
/** Parallax starts when the grid row top reaches this distance from the viewport top. */
const PARALLAX_ARM_VIEWPORT_PX = 200;

function stickyTopPx(): number {
  const raw = WHY_CHOOSE_STICKY_TOP.trim();
  if (raw.endsWith("rem")) {
    const rem = Number.parseFloat(raw);
    if (Number.isFinite(rem)) {
      const root =
        typeof document !== "undefined"
          ? Number.parseFloat(getComputedStyle(document.documentElement).fontSize)
          : 16;
      return rem * (Number.isFinite(root) ? root : 16);
    }
  }
  return 88;
}

type ServicesWhyChooseDesktopRowProps = {
  meetingImageSrc: string;
  featureIconSrc: string;
  items: ServicesWhyChooseItem[];
};

export function ServicesWhyChooseDesktopRow({
  meetingImageSrc,
  featureIconSrc,
  items,
}: ServicesWhyChooseDesktopRowProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const travelRef = useRef(0);
  const reduceMotion = useReducedMotion();

  const imageY = useMotionValue(0);

  const syncImageY = useCallback(() => {
    if (reduceMotion) {
      imageY.set(0);
      return;
    }

    const grid = trackRef.current;
    if (!grid) return;

    const travel = travelRef.current;
    if (travel <= 0) {
      imageY.set(0);
      return;
    }

    const gridTop = grid.getBoundingClientRect().top;
    const y = Math.min(travel, Math.max(0, PARALLAX_ARM_VIEWPORT_PX - gridTop));
    imageY.set(y);
  }, [imageY, reduceMotion]);

  useLayoutEffect(() => {
    const cards = cardsRef.current;
    if (!cards) return;

    const applyRunway = () => {
      const grid = trackRef.current;
      const leftCol = leftColRef.current;
      if (!grid || !leftCol) return;

      const cardsHeight = cards.offsetHeight;
      const travel = Math.max(0, cardsHeight - MEETING_IMAGE_HEIGHT_PX);
      const stickyTop = stickyTopPx();

      const gridRunwayPx =
        travel > 0
          ? cardsHeight + stickyTop + travel
          : MEETING_IMAGE_HEIGHT_PX;

      travelRef.current = travel;
      grid.style.minHeight = `${gridRunwayPx}px`;
      leftCol.style.height = `${gridRunwayPx}px`;
      syncImageY();
    };

    applyRunway();
    syncImageY();

    window.addEventListener("scroll", syncImageY, { passive: true });
    window.addEventListener("resize", applyRunway);

    const observer = new ResizeObserver(applyRunway);
    observer.observe(cards);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", syncImageY);
      window.removeEventListener("resize", applyRunway);
    };
  }, [items, syncImageY]);

  return (
    <div className="hidden lg:block">
      <div
        ref={trackRef}
        className="grid grid-cols-[minmax(0,722px)_minmax(0,1fr)] items-start gap-9 overflow-visible"
      >
        <div ref={leftColRef} className="relative w-full overflow-hidden">
          <motion.div
            className="relative z-[1] h-[420px] w-full overflow-hidden rounded-2xl will-change-transform"
            style={{ y: reduceMotion ? 0 : imageY }}
          >
            <Image
              src={meetingImageSrc}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 722px"
            />
          </motion.div>
        </div>

        <div
          ref={cardsRef}
          className="sticky w-full shrink-0 self-start"
          style={{ top: WHY_CHOOSE_STICKY_TOP }}
        >
          <ServicesWhyChooseStickyStack
            items={items}
            featureIconSrc={featureIconSrc}
          />
        </div>
      </div>
    </div>
  );
}