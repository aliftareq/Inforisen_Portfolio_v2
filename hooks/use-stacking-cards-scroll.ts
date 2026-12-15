"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import { useEffect, type RefObject } from "react";

import {
  STACKING_CARD_SCALE_MIN,
  STACKING_CARD_SCRUB,
} from "@/lib/stacking-cards/constants";

gsap.registerPlugin(ScrollTrigger);

type UseStackingCardsScrollOptions = {
  wrapperRef: RefObject<HTMLElement | null>;
  cardSelector?: string;
  /** When true (default), scroll-driven scale runs only at lg+. */
  lgOnly?: boolean;
};

function scaleForCardIndex(
  index: number,
  cardCount: number,
  progress: number,
): number {
  if (cardCount <= 1 || index === cardCount - 1) {
    return 1;
  }

  const handoffStart = index / (cardCount - 1);
  const handoffEnd = (index + 1) / (cardCount - 1);

  if (progress >= handoffEnd) {
    return STACKING_CARD_SCALE_MIN;
  }
  if (progress <= handoffStart) {
    return 1;
  }

  const t = (progress - handoffStart) / (handoffEnd - handoffStart);
  return 1 - t * (1 - STACKING_CARD_SCALE_MIN);
}

export function useStackingCardsScroll({
  wrapperRef,
  cardSelector = ".stacking-cards__card",
  lgOnly = true,
}: UseStackingCardsScrollOptions) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const cards = gsap.utils.toArray<HTMLElement>(cardSelector, wrapper);
    const resetScale = () => {
      cards.forEach((card) => {
        gsap.set(card, { clearProps: "transform" });
      });
    };

    if (reduceMotion || cards.length <= 1) {
      resetScale();
      return;
    }

    let disposed = false;
    let ctx: gsap.Context | undefined;

    const init = () => {
      if (disposed) return;
      ctx?.revert();

      ctx = gsap.context(() => {
        const runScaleAnimation = () => {
          cards.forEach((card) => {
            gsap.set(card, {
              transformOrigin: "center top",
              force3D: true,
            });
          });

          const trigger = ScrollTrigger.create({
            trigger: wrapper,
            start: "top top",
            end: "bottom bottom",
            scrub: STACKING_CARD_SCRUB,
            invalidateOnRefresh: true,
            onUpdate(self) {
              const { progress } = self;
              cards.forEach((card, index) => {
                const scale = scaleForCardIndex(index, cards.length, progress);
                gsap.set(card, { scale });
              });
            },
          });

          return () => {
            trigger.kill();
            resetScale();
          };
        };

        if (lgOnly) {
          const mm = gsap.matchMedia();
          mm.add("(min-width: 64rem)", runScaleAnimation);
          mm.add("(max-width: 63.99rem)", () => {
            resetScale();
          });
        } else {
          return runScaleAnimation();
        }
      }, wrapper);

      ScrollTrigger.refresh();
    };

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(init);
    });

    const images = wrapper.querySelectorAll("img");
    const onImageLoad = () => ScrollTrigger.refresh();
    images.forEach((img) => {
      if (img.complete) return;
      img.addEventListener("load", onImageLoad, { once: true });
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      images.forEach((img) => {
        img.removeEventListener("load", onImageLoad);
      });
      ctx?.revert();
      resetScale();
    };
  }, [cardSelector, lgOnly, reduceMotion, wrapperRef]);
}