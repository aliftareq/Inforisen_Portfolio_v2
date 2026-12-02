"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, type RefObject } from "react";

import {
  ACTIVE_INDEX_2,
  ACTIVE_INDEX_3,
  SERVICES_SCROLL_SCRUB,
  T_DUR,
  T_ENTER_2_AT,
  T_ENTER_3_AT,
  T_EXIT_1_AT,
  T_EXIT_2_AT,
  T_HOLD_3_AT,
  T_HOLD_3_DUR,
} from "@/lib/home/services-scroll";

gsap.registerPlugin(ScrollTrigger);

export function servicesActiveIndexFromProgress(progress: number) {
  if (progress < ACTIVE_INDEX_2) return 0;
  if (progress < ACTIVE_INDEX_3) return 1;
  return 2;
}

type UseServicesScrollOptions = {
  sectionRef: RefObject<HTMLElement | null>;
  rootRef: RefObject<HTMLElement | null>;
  onActiveIndex?: (index: number) => void;
};

export function useServicesScroll({
  sectionRef,
  rootRef,
  onActiveIndex,
}: UseServicesScrollOptions) {
  const reduceMotion = useReducedMotion();
  const lenis = useLenis();
  const onActiveIndexRef = useRef(onActiveIndex);
  onActiveIndexRef.current = onActiveIndex;

  useEffect(() => {
    if (reduceMotion) return;

    const section = sectionRef.current;
    const root = rootRef.current;
    if (!section || !root) return;

    const onLenisScroll = () => ScrollTrigger.update();
    lenis?.on("scroll", onLenisScroll);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const copy1 = root.querySelector<HTMLElement>(
          ".services-featured-card__copy--1",
        );
        const copy2 = root.querySelector<HTMLElement>(
          ".services-featured-card__copy--2",
        );
        const copy3 = root.querySelector<HTMLElement>(
          ".services-featured-card__copy--3",
        );
        const layerFront = root.querySelector<HTMLElement>(
          ".stacked-card-preview__layer--front",
        );
        const layerMid = root.querySelector<HTMLElement>(
          ".stacked-card-preview__layer--mid",
        );

        if (!copy1 || !copy2 || !copy3 || !layerFront || !layerMid) return;

        gsap.set(copy1, { autoAlpha: 1, yPercent: 0 });
        gsap.set([copy2, copy3], { autoAlpha: 0, yPercent: 100 });
        gsap.set([layerFront, layerMid], { autoAlpha: 1, xPercent: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: SERVICES_SCROLL_SCRUB,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const index = servicesActiveIndexFromProgress(self.progress);
              onActiveIndexRef.current?.(index);
            },
          },
        });

        tl.addLabel("exit1", T_EXIT_1_AT)
          .to(
            copy1,
            { yPercent: -100, autoAlpha: 0, duration: T_DUR },
            "exit1",
          )
          .to(
            layerFront,
            { xPercent: -100, autoAlpha: 0, duration: T_DUR },
            "exit1",
          );

        tl.addLabel("enter2", T_ENTER_2_AT).fromTo(
          copy2,
          { yPercent: 100, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: T_DUR,
            immediateRender: false,
          },
          "enter2",
        );

        tl.addLabel("exit2", T_EXIT_2_AT)
          .to(
            copy2,
            {
              yPercent: -100,
              autoAlpha: 0,
              duration: T_DUR,
              immediateRender: false,
            },
            "exit2",
          )
          .to(
            layerMid,
            { xPercent: 100, autoAlpha: 0, duration: T_DUR },
            "exit2",
          );

        tl.addLabel("enter3", T_ENTER_3_AT).fromTo(
          copy3,
          { yPercent: 100, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: T_DUR,
            immediateRender: false,
          },
          "enter3",
        );

        tl.to({}, { duration: T_HOLD_3_DUR }, T_HOLD_3_AT);

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("resize", refresh, { passive: true });
        document.fonts?.ready?.then(refresh);
        requestAnimationFrame(refresh);

        return () => {
          window.removeEventListener("resize", refresh);
        };
      });

      return () => mm.revert();
    }, root);

    return () => {
      lenis?.off("scroll", onLenisScroll);
      ctx.revert();
    };
  }, [lenis, reduceMotion, rootRef, sectionRef]);
}