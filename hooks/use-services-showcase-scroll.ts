"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useEffect, type RefObject } from "react";

import {
  SERVICES_SHOWCASE_CLIP_RADIUS,
  SERVICES_SHOWCASE_LEAVE_HIDE_OFFSET,
  SERVICES_SHOWCASE_REVEAL_END,
  SERVICES_SHOWCASE_REVEAL_START,
  SERVICES_SHOWCASE_SCRUB,
} from "@/lib/services/showcase-scroll";

gsap.registerPlugin(ScrollTrigger);

type UseServicesShowcaseScrollOptions = {
  stackRef: RefObject<HTMLElement | null>;
};

const CLIP_OPEN = `inset(0% 0% 0% 0% round ${SERVICES_SHOWCASE_CLIP_RADIUS})`;
const CLIP_CLOSED_BOTTOM = `inset(0% 0% 100% 0% round ${SERVICES_SHOWCASE_CLIP_RADIUS})`;
const CLIP_CLOSED_TOP = `inset(100% 0% 0% 0% round ${SERVICES_SHOWCASE_CLIP_RADIUS})`;

const HANDOFF_DURATION = 1;
const LEAVE_HIDE_START = SERVICES_SHOWCASE_LEAVE_HIDE_OFFSET;
const LEAVE_HIDE_DURATION = HANDOFF_DURATION - LEAVE_HIDE_START;

function setPanelClipShell(el: HTMLElement, clip: string) {
  gsap.set(el, { clipPath: clip, webkitClipPath: clip, force3D: true });
  el.style.clipPath = clip;
  el.style.setProperty("-webkit-clip-path", clip);
}

function clearPanelClip(el: HTMLElement) {
  el.style.clipPath = "none";
  el.style.setProperty("-webkit-clip-path", "none");
}

function resetPanelClip(el: HTMLElement) {
  el.style.removeProperty("clip-path");
  el.style.removeProperty("-webkit-clip-path");
}

function setMediaHidden(media: HTMLElement | null, hidden: boolean) {
  if (!media) return;
  gsap.set(media, { opacity: hidden ? 0 : 1 });
}

function resetMedia(media: HTMLElement) {
  media.style.removeProperty("opacity");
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
    const mediaBlocks = stack.querySelectorAll<HTMLElement>(
      ".services-showcase-card__media",
    );

    if (reduceMotion) {
      shells.forEach(resetPanelClip);
      mediaBlocks.forEach(resetMedia);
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
          const shellByCard = cards.map(
            (card) =>
              card.querySelector<HTMLElement>(
                ".services-showcase-card__panel-shell",
              )!,
          );
          const mediaByCard = cards.map((card) =>
            card.querySelector<HTMLElement>(".services-showcase-card__media"),
          );
          const timelines: gsap.core.Timeline[] = [];
          const extraTriggers: ScrollTrigger[] = [];

          shellByCard.forEach((shell, index) => {
            if (!shell) return;
            setPanelClipShell(shell, CLIP_CLOSED_BOTTOM);
            setMediaHidden(mediaByCard[index], index !== 0);
          });

          const firstShell = shellByCard[0];
          if (firstShell) {
            const revealFirst = gsap.timeline({
              defaults: { ease: "none", duration: HANDOFF_DURATION },
              scrollTrigger: {
                trigger: cards[0],
                start: SERVICES_SHOWCASE_REVEAL_START,
                end: SERVICES_SHOWCASE_REVEAL_END,
                scrub: SERVICES_SHOWCASE_SCRUB,
                invalidateOnRefresh: true,
              },
            });
            revealFirst.fromTo(
              firstShell,
              {
                clipPath: CLIP_CLOSED_BOTTOM,
                webkitClipPath: CLIP_CLOSED_BOTTOM,
              },
              {
                clipPath: CLIP_OPEN,
                webkitClipPath: CLIP_OPEN,
                immediateRender: false,
              },
              0,
            );
            timelines.push(revealFirst);
          }

          for (let i = 1; i < cards.length; i += 1) {
            const leavingShell = shellByCard[i - 1];
            const enteringShell = shellByCard[i];
            const enteringMedia = mediaByCard[i];
            if (!leavingShell || !enteringShell) continue;

            setPanelClipShell(enteringShell, CLIP_CLOSED_BOTTOM);
            setMediaHidden(enteringMedia, true);

            const handoff = gsap.timeline({
              defaults: { ease: "none", duration: HANDOFF_DURATION },
              scrollTrigger: {
                trigger: cards[i],
                start: SERVICES_SHOWCASE_REVEAL_START,
                end: SERVICES_SHOWCASE_REVEAL_END,
                scrub: SERVICES_SHOWCASE_SCRUB,
                invalidateOnRefresh: true,
                onUpdate(self) {
                  setMediaHidden(enteringMedia, self.progress <= 0);
                },
              },
            });

            handoff.fromTo(
              enteringShell,
              {
                clipPath: CLIP_CLOSED_BOTTOM,
                webkitClipPath: CLIP_CLOSED_BOTTOM,
              },
              {
                clipPath: CLIP_OPEN,
                webkitClipPath: CLIP_OPEN,
                immediateRender: false,
                duration: HANDOFF_DURATION,
              },
              0,
            );

            handoff.fromTo(
              leavingShell,
              {
                clipPath: CLIP_OPEN,
                webkitClipPath: CLIP_OPEN,
              },
              {
                clipPath: CLIP_CLOSED_TOP,
                webkitClipPath: CLIP_CLOSED_TOP,
                immediateRender: false,
                duration: LEAVE_HIDE_DURATION,
              },
              LEAVE_HIDE_START,
            );

            timelines.push(handoff);
          }

          const lastShell = shellByCard[shellByCard.length - 1];
          const lastCard = cards[cards.length - 1];
          if (lastShell && lastCard) {
            const lastPinned = ScrollTrigger.create({
              trigger: lastCard,
              start: SERVICES_SHOWCASE_REVEAL_END,
              endTrigger: stack,
              end: "bottom bottom",
              invalidateOnRefresh: true,
              onToggle(self) {
                if (self.isActive) {
                  clearPanelClip(lastShell);
                }
              },
            });
            extraTriggers.push(lastPinned);
          }

          return () => {
            timelines.forEach((tl) => {
              tl.scrollTrigger?.kill();
              tl.kill();
            });
            extraTriggers.forEach((trigger) => trigger.kill());
            mediaByCard.forEach((media) => {
              if (media) resetMedia(media);
            });
          };
        });

        mm.add("(max-width: 63.99rem)", () => {
          shells.forEach(resetPanelClip);
          mediaBlocks.forEach(resetMedia);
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
      shells.forEach(resetPanelClip);
      mediaBlocks.forEach(resetMedia);
      ctx?.revert();
    };
  }, [lenis, reduceMotion, stackRef]);
}