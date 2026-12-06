"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useEffect, type RefObject } from "react";

import {
  SERVICES_SHOWCASE_CLIP_RADIUS,
  SERVICES_SHOWCASE_REVEAL_EASE_POWER,
  SERVICES_SHOWCASE_REVEAL_END,
  SERVICES_SHOWCASE_REVEAL_START,
  SERVICES_SHOWCASE_SCRUB,
  SERVICES_SHOWCASE_STICKY_TOP,
} from "@/lib/services/showcase-scroll";

function easeReveal(progress: number) {
  const t = Math.min(1, Math.max(0, progress));
  return 1 - (1 - t) ** SERVICES_SHOWCASE_REVEAL_EASE_POWER;
}

gsap.registerPlugin(ScrollTrigger);

type UseServicesShowcaseScrollOptions = {
  stackRef: RefObject<HTMLElement | null>;
};

function formatPanelClip(topPercent: number, bottomPercent: number) {
  const top = Math.min(100, Math.max(0, topPercent));
  const bottom = Math.min(100, Math.max(0, bottomPercent));
  return `inset(${top}% 0% ${bottom}% 0% round ${SERVICES_SHOWCASE_CLIP_RADIUS})`;
}

function setPanelClip(el: HTMLElement, topPercent: number, bottomPercent: number) {
  const clip = formatPanelClip(topPercent, bottomPercent);
  el.style.clipPath = clip;
  el.style.webkitClipPath = clip;
}

function clearPanelClip(el: HTMLElement) {
  el.style.removeProperty("clip-path");
  el.style.removeProperty("-webkit-clip-path");
}

export function useServicesShowcaseScroll({
  stackRef,
}: UseServicesShowcaseScrollOptions) {
  const reduceMotion = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const shells = stack.querySelectorAll<HTMLElement>(
      ".services-showcase-card__panel-shell",
    );

    if (reduceMotion) {
      shells.forEach(clearPanelClip);
      return;
    }

    const onLenisScroll = () => ScrollTrigger.update();
    lenis?.on("scroll", onLenisScroll);

    let disposed = false;
    let ctx: gsap.Context | undefined;

    const init = () => {
      if (disposed) return;
      ctx?.revert();

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 64rem)", () => {
          const cards = gsap.utils.toArray<HTMLElement>(
            ".services-showcase-card",
            stack,
          );
          const triggers: ScrollTrigger[] = [];

          cards.forEach((card, index) => {
            const shell = card.querySelector<HTMLElement>(
              ".services-showcase-card__panel-shell",
            );
            if (!shell) return;

            const nextCard = cards[index + 1];
            const isLast = !nextCard;
            let revealProgress = 0;
            let hideProgress = 0;
            let lastCardLockedOpen = false;

            const applyClip = () => {
              if (isLast && lastCardLockedOpen) {
                clearPanelClip(shell);
                return;
              }

              if (nextCard && hideProgress > 0) {
                if (hideProgress >= 0.995) {
                  setPanelClip(shell, 100, 0);
                  return;
                }
                setPanelClip(shell, easeReveal(hideProgress) * 100, 0);
                return;
              }

              const opened = easeReveal(revealProgress);
              if (opened >= 0.995) {
                clearPanelClip(shell);
                return;
              }

              setPanelClip(shell, 0, (1 - opened) * 100);
            };

            setPanelClip(shell, 0, 100);

            triggers.push(
              ScrollTrigger.create({
                trigger: card,
                start: SERVICES_SHOWCASE_REVEAL_START,
                end: SERVICES_SHOWCASE_REVEAL_END,
                scrub: SERVICES_SHOWCASE_SCRUB,
                invalidateOnRefresh: true,
                onUpdate(self) {
                  if (!lastCardLockedOpen) {
                    revealProgress = self.progress;
                  }
                  applyClip();
                },
              }),
            );

            if (isLast) {
              triggers.push(
                ScrollTrigger.create({
                  trigger: card,
                  start: SERVICES_SHOWCASE_REVEAL_END,
                  endTrigger: stack,
                  end: "bottom bottom",
                  invalidateOnRefresh: true,
                  onToggle(self) {
                    lastCardLockedOpen = self.isActive;
                    if (lastCardLockedOpen) {
                      revealProgress = 1;
                      clearPanelClip(shell);
                    }
                    applyClip();
                  },
                }),
              );
            } else {
              triggers.push(
                ScrollTrigger.create({
                  trigger: nextCard,
                  start: "top bottom",
                  end: `top ${SERVICES_SHOWCASE_STICKY_TOP}`,
                  scrub: SERVICES_SHOWCASE_SCRUB,
                  invalidateOnRefresh: true,
                  onUpdate(self) {
                    hideProgress = self.progress;
                    applyClip();
                  },
                  onLeaveBack() {
                    hideProgress = 0;
                    applyClip();
                  },
                }),
              );
            }
          });

          return () => {
            triggers.forEach((trigger) => trigger.kill());
          };
        });

        mm.add("(max-width: 63.99rem)", () => {
          shells.forEach(clearPanelClip);
        });
      }, stack);

      ScrollTrigger.refresh();
    };

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(init);
    });

    const images = stack.querySelectorAll("img");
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
      lenis?.off("scroll", onLenisScroll);
      window.removeEventListener("resize", onResize);
      images.forEach((img) => {
        img.removeEventListener("load", onImageLoad);
      });
      shells.forEach(clearPanelClip);
      ctx?.revert();
    };
  }, [lenis, reduceMotion, stackRef]);
}