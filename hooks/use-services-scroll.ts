"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, type RefObject } from "react";

import {
  SERVICES_ACTIVE_INDEX_2,
  SERVICES_ACTIVE_INDEX_3,
  SERVICES_SCROLL_SCRUB,
  SERVICES_TIMELINE_DURATION,
  SERVICES_TL_HOLD_3_AT,
  SERVICES_TL_HOLD_3_DUR,
  SERVICES_TL_TRANS_1_2_AT,
  SERVICES_TL_TRANS_2_3_AT,
  SERVICES_TL_TRANS_DUR,
} from "@/lib/home/services-scroll";

gsap.registerPlugin(ScrollTrigger);

export function servicesActiveIndexFromProgress(progress: number) {
  const t = progress * SERVICES_TIMELINE_DURATION;
  if (t < SERVICES_ACTIVE_INDEX_2) return 0;
  if (t < SERVICES_ACTIVE_INDEX_3) return 1;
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

        gsap.set(copy1, { autoAlpha: 1, yPercent: 0, force3D: true });
        gsap.set(copy2, {
          autoAlpha: 0,
          yPercent: 100,
          visibility: "hidden",
          force3D: true,
        });
        gsap.set(copy3, {
          autoAlpha: 0,
          yPercent: 100,
          visibility: "hidden",
          force3D: true,
        });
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

        const transEase = "none";
        const beat = {
          duration: SERVICES_TL_TRANS_DUR,
          ease: transEase,
        };

        /* 1st copy ↔ 1st card: exit up while 2nd copy enters — same beat */
        tl.add("trans_1_2", SERVICES_TL_TRANS_1_2_AT);
        tl.fromTo(
          copy1,
          { autoAlpha: 1, yPercent: 0 },
          { autoAlpha: 0, yPercent: -100, ...beat, force3D: true },
          "trans_1_2",
        );
        tl.fromTo(
          copy2,
          { autoAlpha: 0, yPercent: 100, visibility: "hidden" },
          {
            autoAlpha: 1,
            yPercent: 0,
            visibility: "visible",
            ...beat,
            immediateRender: false,
            force3D: true,
          },
          "trans_1_2",
        );
        tl.fromTo(
          layerFront,
          { autoAlpha: 1, xPercent: 0 },
          { autoAlpha: 0, xPercent: -100, ...beat },
          "trans_1_2",
        );

        /* 2nd copy ↔ 2nd card: exit while 3rd copy enters — same beat */
        tl.add("trans_2_3", SERVICES_TL_TRANS_2_3_AT);
        tl.fromTo(
          copy2,
          { autoAlpha: 1, yPercent: 0 },
          {
            autoAlpha: 0,
            yPercent: -100,
            ...beat,
            immediateRender: false,
            force3D: true,
          },
          "trans_2_3",
        );
        tl.fromTo(
          copy3,
          { autoAlpha: 0, yPercent: 100, visibility: "hidden" },
          {
            autoAlpha: 1,
            yPercent: 0,
            visibility: "visible",
            ...beat,
            immediateRender: false,
            force3D: true,
          },
          "trans_2_3",
        );
        tl.fromTo(
          layerMid,
          { autoAlpha: 1, xPercent: 0 },
          { autoAlpha: 0, xPercent: 100, ...beat },
          "trans_2_3",
        );

        tl.to({}, { duration: SERVICES_TL_HOLD_3_DUR }, SERVICES_TL_HOLD_3_AT);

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