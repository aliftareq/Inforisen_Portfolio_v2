"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { useSectionScrollRef } from "@/components/shared/section-scroll-meta";
import {
  projectsCubeRotateDegrees,
  projectsCubeRotationEndScroll,
  projectsCubeRotationProgressFromScroll,
  projectsCubeRotationStartScroll,
} from "@/lib/home/projects-cube";
import { cn } from "@/lib/utils";
import "@/styles/projects-cuboid.css";

gsap.registerPlugin(ScrollTrigger);

type ProjectsHeroCubeProps = {
  faceSrcs: string[];
  className?: string;
};

/**
 * Richard template face order (scroll: front → bottom → back → top):
 * heroCubeFaces[0] → face-one, [1] → face-two, [2] → face-four, [3] → face-three
 */
const FACE_RENDER_ORDER = [
  { className: "face-one", faceIndex: 0 },
  { className: "face-two", faceIndex: 1 },
  { className: "face-four", faceIndex: 2 },
  { className: "face-three", faceIndex: 3 },
] as const;

export function ProjectsHeroCube({
  faceSrcs,
  className,
}: ProjectsHeroCubeProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useSectionScrollRef();
  const lenis = useLenis();
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const sources = (() => {
    const faces = faceSrcs.slice(0, 4);
    while (faces.length < 4 && faceSrcs[0]) faces.push(faceSrcs[0]);
    return faces;
  })();

  useEffect(() => {
    sources.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [sources]);

  useEffect(() => {
    if (reduceMotion) return;

    const section = sectionRef?.current;
    const wrapper = wrapperRef.current;
    if (!section || !wrapper) return;

    wrapper.style.setProperty("--cube-rx", "0deg");

    const onLenisScroll = () => ScrollTrigger.update();
    lenis?.on("scroll", onLenisScroll);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const span = self.end - self.start;
        if (span < 1) return;

        const scroll = self.scroll();
        const rotationStart = projectsCubeRotationStartScroll(
          self.start,
          span,
        );
        const rotationEnd = projectsCubeRotationEndScroll(self.end, span);
        const linear = projectsCubeRotationProgressFromScroll(
          scroll,
          rotationStart,
          rotationEnd,
        );
        const deg = projectsCubeRotateDegrees(linear);
        wrapper.style.setProperty("--cube-rx", `${deg}deg`);
      },
    });

    const ro = new ResizeObserver(() => ScrollTrigger.refresh());
    if (containerRef.current) ro.observe(containerRef.current);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize, { passive: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      lenis?.off("scroll", onLenisScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      trigger.kill();
    };
  }, [lenis, reduceMotion, sectionRef, sources.length]);

  if (reduceMotion) {
    return (
      <div
        className={cn(
          "projects-hero-block__card relative aspect-[778/509] w-full overflow-hidden rounded-[18px] bg-white",
          className,
        )}
      >
        <Image
          src={sources[0]}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 778px"
          className="object-cover"
          priority
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "projects-hero-block__card _3d-container relative aspect-[778/509] w-full max-w-full",
        className,
      )}
      data-cube-faces="4"
    >
      <div ref={wrapperRef} className="_3d-wrapper projects-cube">
        {FACE_RENDER_ORDER.map(({ className: faceClass, faceIndex }) => (
          <div key={faceClass} className={faceClass}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sources[faceIndex]}
              alt=""
              className="_3d-image"
              width={778}
              height={509}
              loading={faceIndex === 0 ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}