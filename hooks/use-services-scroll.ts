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
  SERVICES_TIMELINE_DURATION,
  T_DUR,
  SERVICES_COPY_CROSS_GAP_Y,
  T_EXIT_1_AT,
  T_EXIT_2_AT,
  T_HOLD_3_AT,
  T_HOLD_3_DUR,
} from "@/lib/home/services-scroll";

const SCROLL_TRIGGER_ID = "services-featured-scroll";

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

    let disposed = false;
    let raf = 0;
    let ctx: gsap.Context | undefined;
    let mmCleanup: (() => void) | undefined;
    let refreshTimer: ReturnType<typeof setTimeout> | undefined;

    const onLenisScroll = () => ScrollTrigger.update();

    const refreshAll = () => {
      ScrollTrigger.refresh();
    };

    const teardown = () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (refreshTimer) clearTimeout(refreshTimer);
      lenis?.off("scroll", onLenisScroll);
      ScrollTrigger.getById(SCROLL_TRIGGER_ID)?.kill();
      mmCleanup?.();
      ctx?.revert();
      ctx = undefined;
    };

    const initWhenReady = () => {
      if (disposed) return;

      const section = sectionRef.current;
      const root = rootRef.current;
      if (!section || !root) {
        raf = requestAnimationFrame(initWhenReady);
        return;
      }

      lenis?.on("scroll", onLenisScroll);

      ctx = gsap.context(() => {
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

          if (!copy1 || !copy2 || !copy3 || !layerFront || !layerMid) {
            return undefined;
          }

          gsap.set(copy1, { autoAlpha: 1, yPercent: 0, clearProps: "transform" });
          gsap.set(copy2, {
            autoAlpha: 0,
            yPercent: 100,
            visibility: "hidden",
          });
          gsap.set(copy3, {
            autoAlpha: 0,
            yPercent: 100 + SERVICES_COPY_CROSS_GAP_Y,
            visibility: "hidden",
          });
          gsap.set([layerFront, layerMid], {
            autoAlpha: 1,
            xPercent: 0,
            clearProps: "transform",
          });

          const existing = ScrollTrigger.getById(SCROLL_TRIGGER_ID);
          existing?.kill();

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              id: SCROLL_TRIGGER_ID,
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

          tl.addLabel("beat_1_2", T_EXIT_1_AT)
            .to(
              copy1,
              {
                yPercent: -100,
                autoAlpha: 0,
                duration: T_DUR,
                overwrite: "auto",
              },
              "beat_1_2",
            )
            .to(
              layerFront,
              { xPercent: -100, autoAlpha: 0, duration: T_DUR },
              "beat_1_2",
            )
            .fromTo(
              copy2,
              { yPercent: 100, autoAlpha: 0, visibility: "hidden" },
              {
                yPercent: 0,
                autoAlpha: 1,
                visibility: "visible",
                duration: T_DUR,
                immediateRender: false,
                overwrite: "auto",
              },
              "beat_1_2",
            );

          const crossY = 100 + SERVICES_COPY_CROSS_GAP_Y;

          tl.addLabel("beat_2_3", T_EXIT_2_AT)
            .fromTo(
              copy2,
              { yPercent: 0, autoAlpha: 1, visibility: "visible" },
              {
                yPercent: -crossY,
                autoAlpha: 0,
                duration: T_DUR,
                immediateRender: false,
                overwrite: "auto",
              },
              "beat_2_3",
            )
            .to(
              layerMid,
              { xPercent: 100, autoAlpha: 0, duration: T_DUR },
              "beat_2_3",
            )
            .fromTo(
              copy3,
              { yPercent: crossY, autoAlpha: 0, visibility: "hidden" },
              {
                yPercent: 0,
                autoAlpha: 1,
                visibility: "visible",
                duration: T_DUR,
                immediateRender: false,
                overwrite: "auto",
              },
              "beat_2_3",
            );

          tl.to({}, { duration: T_HOLD_3_DUR }, T_HOLD_3_AT);

          const onResize = () => refreshAll();
          window.addEventListener("resize", onResize, { passive: true });
          document.fonts?.ready?.then(refreshAll);
          refreshTimer = setTimeout(refreshAll, 150);
          requestAnimationFrame(refreshAll);

          return () => {
            window.removeEventListener("resize", onResize);
          };
        });

        mmCleanup = () => mm.revert();
      }, root);
    };

    initWhenReady();

    return teardown;
  }, [lenis, reduceMotion, rootRef, sectionRef]);

  useEffect(() => {
    if (reduceMotion) return;
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [reduceMotion, SERVICES_TIMELINE_DURATION]);
}