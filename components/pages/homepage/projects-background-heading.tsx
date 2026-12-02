"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { useSectionScrollRef } from "@/components/shared/section-scroll-meta";
import { projectsHeadingMotion } from "@/lib/home/projects-cube";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type ProjectsBackgroundHeadingProps = {
  text: string;
  className?: string;
};

export function ProjectsBackgroundHeading({
  text,
  className,
}: ProjectsBackgroundHeadingProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useSectionScrollRef();
  const lenis = useLenis();
  const headingRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (reduceMotion) {
      const heading = headingRef.current;
      if (heading) {
        heading.style.transform = "translate3d(-50%, 0px, 0px)";
        heading.style.opacity = "1";
        heading.style.filter = "none";
        heading.style.removeProperty("opacity");
      }
      return;
    }

    const section = sectionRef?.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    const applyMotion = (pinProgress: number) => {
      const { y, z, opacity, blurPx, scale, brightness } =
        projectsHeadingMotion(pinProgress);
      heading.style.transform = `translate3d(-50%, ${y}px, ${z}px) scale(${scale})`;
      heading.style.opacity = String(opacity);
      const filters: string[] = [];
      if (brightness < 0.995) {
        filters.push(`brightness(${brightness})`);
      }
      if (blurPx > 0.2) {
        filters.push(`blur(${blurPx}px)`);
      }
      heading.style.filter = filters.length > 0 ? filters.join(" ") : "none";
    };

    const readPinProgress = (self: ScrollTrigger) => {
      const span = self.end - self.start;
      return span > 0
        ? gsap.utils.clamp(0, 1, (self.scroll() - self.start) / span)
        : 0;
    };

    const onLenisScroll = () => ScrollTrigger.update();
    lenis?.on("scroll", onLenisScroll);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      invalidateOnRefresh: true,
      onUpdate: (self) => applyMotion(readPinProgress(self)),
    });

    applyMotion(readPinProgress(trigger));

    const onResize = () => {
      ScrollTrigger.refresh();
      applyMotion(readPinProgress(trigger));
    };
    window.addEventListener("resize", onResize, { passive: true });
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      applyMotion(readPinProgress(trigger));
    });

    return () => {
      lenis?.off("scroll", onLenisScroll);
      window.removeEventListener("resize", onResize);
      trigger.kill();
    };
  }, [lenis, reduceMotion, sectionRef]);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-visible [perspective:2200px] [perspective-origin:50%_34%]"
      aria-hidden
    >
      <p
        ref={headingRef}
        className={cn(
          "absolute top-[clamp(3rem,18vw,141px)] left-1/2 z-0 w-full bg-gradient-to-b from-white/[0.26] to-white/[0.03] bg-clip-text text-center text-[clamp(3.5rem,14vw,178px)] leading-[1.1] font-[510] text-transparent whitespace-nowrap opacity-0 select-none will-change-[transform,opacity,filter] [transform-style:preserve-3d]",
          className,
        )}
      >
        {text}
      </p>
    </div>
  );
}