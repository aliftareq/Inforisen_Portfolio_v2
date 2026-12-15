"use client";

import { useEffect, useRef, useState } from "react";
import {
  GradientASCII,
  HERO_ASCII_PROPS,
  type GradientASCIIProps,
} from "@/components/ui/gradient-ascii";
import { subscribeHeroPillsActivity } from "@/lib/hero-pills-activity";
import { cn } from "@/lib/utils";

type HeroAsciiLayerProps = {
  className?: string;
  asciiProps?: Partial<GradientASCIIProps>;
  gradientClassName?: string;
  /** Home hero linear mask; disable when `className` supplies its own (e.g. services curve). */
  useHomeMask?: boolean;
};

export function HeroAsciiLayer({
  className,
  asciiProps,
  gradientClassName = "size-full min-h-0 min-w-0",
  useHomeMask = true,
}: HeroAsciiLayerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pillsMoving, setPillsMoving] = useState(false);
  const [narrowViewport, setNarrowViewport] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const onNarrow = () => setNarrowViewport(mq.matches);
    onNarrow();
    mq.addEventListener("change", onNarrow);
    const unsubPills = subscribeHeroPillsActivity(setPillsMoving);
    return () => {
      mq.removeEventListener("change", onNarrow);
      unsubPills();
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReducedMotion(mq.matches);
    onMotion();
    mq.addEventListener("change", onMotion);
    setReady(true);
    const root = rootRef.current;
    if (!root) return () => mq.removeEventListener("change", onMotion);
    const io = new IntersectionObserver(([e]) => setInView(Boolean(e?.isIntersecting)), {
      threshold: 0.05,
    });
    io.observe(root);
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    onVis();
    return () => {
      mq.removeEventListener("change", onMotion);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const showAscii = ready && !reducedMotion;
  const paused = !inView || tabHidden || (narrowViewport && pillsMoving);

  return (
    <div
      ref={rootRef}
      className={cn(
        useHomeMask && "hero-ascii-layer",
        "absolute inset-0 size-full min-h-0 min-w-0 transition-opacity duration-500",
        ready ? "opacity-100" : "opacity-0",
        showAscii ? null : "pointer-events-none",
        className,
      )}
    >
      {showAscii ? (
        <GradientASCII
          {...HERO_ASCII_PROPS}
          {...asciiProps}
          paused={paused}
          className={gradientClassName}
        />
      ) : null}
    </div>
  );
}