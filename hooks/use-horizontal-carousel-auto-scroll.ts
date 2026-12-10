"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, type RefObject } from "react";

function scrollStepForTrack(track: HTMLDivElement): number {
  const first = track.firstElementChild;
  if (!(first instanceof HTMLElement)) return track.clientWidth;
  const styles = getComputedStyle(track);
  const gap =
    Number.parseFloat(styles.columnGap || "0") ||
    Number.parseFloat(styles.gap || "0") ||
    16;
  return first.offsetWidth + gap;
}

type UseHorizontalCarouselAutoScrollOptions = {
  enabled?: boolean;
  intervalMs?: number;
  pauseAfterInteractionMs?: number;
};

/**
 * Auto-advances a horizontal snap carousel (testimonials, benefits, etc.).
 * Pauses while hovered, focused, or after manual scroll.
 */
export function useHorizontalCarouselAutoScroll(
  trackRef: RefObject<HTMLDivElement | null>,
  {
    enabled = true,
    intervalMs = 5500,
    pauseAfterInteractionMs = 8000,
  }: UseHorizontalCarouselAutoScrollOptions = {},
) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!enabled || reduceMotion) return;

    const track = trackRef.current;
    if (!track) return;

    let intervalId = 0;
    let resumeTimeoutId = 0;
    let paused = false;
    let programmaticScroll = false;

    const clearResumeTimer = () => {
      if (resumeTimeoutId) {
        window.clearTimeout(resumeTimeoutId);
        resumeTimeoutId = 0;
      }
    };

    const pause = (temporaryMs?: number) => {
      paused = true;
      clearResumeTimer();
      if (temporaryMs != null) {
        resumeTimeoutId = window.setTimeout(() => {
          paused = false;
          resumeTimeoutId = 0;
        }, temporaryMs);
      }
    };

    const advance = () => {
      if (paused || !trackRef.current) return;
      const el = trackRef.current;
      const step = scrollStepForTrack(el);
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;

      programmaticScroll = true;

      const atEnd = el.scrollLeft >= maxScroll - 4;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }

      window.setTimeout(() => {
        programmaticScroll = false;
      }, 400);
    };

    intervalId = window.setInterval(advance, intervalMs);

    const onEnter = () => pause();
    const onLeave = () => {
      paused = false;
      clearResumeTimer();
    };
    const onFocusIn = () => pause();
    const onFocusOut = (e: FocusEvent) => {
      if (!track.contains(e.relatedTarget as Node)) onLeave();
    };
    const onWheel = () => pause(pauseAfterInteractionMs);
    const onScroll = () => {
      if (programmaticScroll) return;
      pause(pauseAfterInteractionMs);
    };

    track.addEventListener("mouseenter", onEnter);
    track.addEventListener("mouseleave", onLeave);
    track.addEventListener("focusin", onFocusIn);
    track.addEventListener("focusout", onFocusOut);
    track.addEventListener("wheel", onWheel, { passive: true });
    track.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearInterval(intervalId);
      clearResumeTimer();
      track.removeEventListener("mouseenter", onEnter);
      track.removeEventListener("mouseleave", onLeave);
      track.removeEventListener("focusin", onFocusIn);
      track.removeEventListener("focusout", onFocusOut);
      track.removeEventListener("wheel", onWheel);
      track.removeEventListener("scroll", onScroll);
    };
  }, [
    enabled,
    intervalMs,
    pauseAfterInteractionMs,
    reduceMotion,
    trackRef,
  ]);
}

export { scrollStepForTrack };