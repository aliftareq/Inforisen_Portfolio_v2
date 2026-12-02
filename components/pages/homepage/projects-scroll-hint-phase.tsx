"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

import { useSectionScrollRef } from "@/components/shared/section-scroll-meta";
import {
  PROJECTS_CUBE_ROTATE_START,
  projectsPinSegmentProgress,
} from "@/lib/home/projects-cube";

gsap.registerPlugin(ScrollTrigger);

type ProjectsScrollHintPhaseProps = {
  children: ReactNode;
};

/** Fades the scroll hint in once the cube rotation phase begins. */
export function ProjectsScrollHintPhase({ children }: ProjectsScrollHintPhaseProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useSectionScrollRef();
  const lenis = useLenis();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion) return;

    const section = sectionRef?.current;
    const wrap = wrapRef.current;
    if (!section || !wrap) return;

    const onLenisScroll = () => ScrollTrigger.update();
    lenis?.on("scroll", onLenisScroll);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: 0.45,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const span = self.end - self.start;
        const pinProgress =
          span > 0
            ? gsap.utils.clamp(0, 1, (self.scroll() - self.start) / span)
            : 0;
        const t = projectsPinSegmentProgress(
          pinProgress,
          PROJECTS_CUBE_ROTATE_START,
          PROJECTS_CUBE_ROTATE_START + 0.05,
        );
        wrap.style.opacity = String(gsap.utils.clamp(0, 1, t));
        wrap.style.pointerEvents = t > 0.4 ? "auto" : "none";
      },
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize, { passive: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      lenis?.off("scroll", onLenisScroll);
      window.removeEventListener("resize", onResize);
      trigger.kill();
    };
  }, [lenis, reduceMotion, sectionRef]);

  return (
    <div
      ref={wrapRef}
      className="flex flex-col items-center gap-2"
      style={{ opacity: reduceMotion ? 1 : 0 }}
    >
      {children}
    </div>
  );
}