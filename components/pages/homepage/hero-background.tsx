"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GradientASCII, HERO_ASCII_PROPS } from "@/components/ui/gradient-ascii";
import { cn } from "@/lib/utils";

type HeroBackgroundProps = {
  backgroundSrc: string;
  className?: string;
};

export function HeroBackground({ backgroundSrc, className }: HeroBackgroundProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReducedMotion(mq.matches);
    onMotion();
    mq.addEventListener("change", onMotion);
    setReady(true);
    const root = rootRef.current;
    if (!root) return () => mq.removeEventListener("change", onMotion);
    const io = new IntersectionObserver(([e]) => setInView(Boolean(e?.isIntersecting)), { threshold: 0.05 });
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
  const paused = !inView || tabHidden;

  return (
    <div ref={rootRef} className={cn("absolute inset-0", className)}>
      <Image src={backgroundSrc} alt="" fill priority sizes="100vw" className="object-cover object-top" />
      {showAscii ? (
        <div
          className={cn(
            "hero-ascii-layer absolute inset-0 size-full min-h-0 min-w-0 mix-blend-screen transition-opacity duration-500",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          <GradientASCII {...HERO_ASCII_PROPS} paused={paused} className="size-full min-h-0 min-w-0" />
        </div>
      ) : null}
    </div>
  );
}
