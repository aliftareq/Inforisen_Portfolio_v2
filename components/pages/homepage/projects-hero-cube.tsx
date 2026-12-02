"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef } from "react";

import { useSectionScrollRef } from "@/components/shared/section-scroll-meta";
import {
  PROJECTS_CUBE_ROTATE_END,
  PROJECTS_CUBE_ROTATE_START,
  easeProjectsCube,
} from "@/lib/home/projects-cube";
import { cn } from "@/lib/utils";
import "@/styles/projects-cuboid.css";

gsap.registerPlugin(ScrollTrigger);

const FACE_CLASS = ["face-one", "face-two", "face-three", "face-four"] as const;

type ProjectsHeroCubeProps = {
  faceSrcs: string[];
  className?: string;
};

export function ProjectsHeroCube({
  faceSrcs,
  className,
}: ProjectsHeroCubeProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useSectionScrollRef();
  const lenis = useLenis();
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const imageFaces = (() => {
    const faces = faceSrcs.slice(0, 4);
    while (faces.length < 4 && faceSrcs[0]) faces.push(faceSrcs[0]);
    return faces;
  })();

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const syncZ = () => {
      const z = Math.round(container.clientHeight / 2);
      container.style.setProperty("--cuboid-z", `${z}px`);
    };

    syncZ();
    const ro = new ResizeObserver(syncZ);
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    imageFaces.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [imageFaces]);

  useEffect(() => {
    if (reduceMotion) return;

    const section = sectionRef?.current;
    const wrapper = wrapperRef.current;
    if (!section || !wrapper) return;

    const onLenisScroll = () => ScrollTrigger.update();
    lenis?.on("scroll", onLenisScroll);

    gsap.set(wrapper, {
      transformStyle: "preserve-3d",
      transformOrigin: "50% 50%",
      force3D: true,
      rotateX: 0,
    });

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: 0.45,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const raw = self.progress;
        const linear = gsap.utils.clamp(
          0,
          1,
          (raw - PROJECTS_CUBE_ROTATE_START) /
            (PROJECTS_CUBE_ROTATE_END - PROJECTS_CUBE_ROTATE_START),
        );
        const eased = easeProjectsCube(linear);
        gsap.set(wrapper, {
          rotateX: eased * -360,
          force3D: true,
        });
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
  }, [imageFaces.length, lenis, reduceMotion, sectionRef]);

  if (reduceMotion) {
    return (
      <div
        className={cn(
          "projects-hero-block__card relative aspect-[778/509] w-full overflow-hidden rounded-[18px] bg-white",
          className,
        )}
      >
        <Image
          src={imageFaces[0]}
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
        "projects-hero-block__card _3d-container relative aspect-[778/509] w-full max-w-full rounded-[18px] bg-black",
        className,
      )}
      data-cube-faces={imageFaces.length}
    >
      <div ref={wrapperRef} className="_3d-wrapper projects-cube">
        {imageFaces.map((src, index) => (
          <div
            key={`${FACE_CLASS[index]}-${src}`}
            className={FACE_CLASS[index]}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              className="_3d-image"
              width={778}
              height={509}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}