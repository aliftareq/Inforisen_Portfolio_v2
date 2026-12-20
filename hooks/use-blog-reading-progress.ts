"use client";

import { useEffect, useState } from "react";

const READING_LINE_OFFSET_PX = 140;

function computeProgress(articleEl: HTMLElement): number {
  const rect = articleEl.getBoundingClientRect();
  const articleTop = window.scrollY + rect.top;
  const articleBottom = articleTop + articleEl.offsetHeight;
  const viewBottom = window.scrollY + window.innerHeight;

  const start = articleTop - READING_LINE_OFFSET_PX;
  const end = articleBottom - READING_LINE_OFFSET_PX;

  if (end <= start) {
    return viewBottom >= articleBottom ? 1 : 0;
  }

  if (viewBottom <= start) return 0;
  if (viewBottom >= end) return 1;

  return (viewBottom - start) / (end - start);
}

export function useBlogReadingProgress(
  articleElementId: string,
  totalMinutes: number,
) {
  const [progressPercent, setProgressPercent] = useState(0);
  const [minutesRemaining, setMinutesRemaining] = useState(totalMinutes);

  useEffect(() => {
    let articleEl: HTMLElement | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let retryTimer = 0;

    const update = () => {
      if (!articleEl) return;
      const progress = computeProgress(articleEl);
      setProgressPercent(progress * 100);
      setMinutesRemaining(Math.max(0, Math.ceil(totalMinutes * (1 - progress))));
    };

    const attach = () => {
      articleEl = document.getElementById(articleElementId);
      if (!articleEl) {
        retryTimer = window.setTimeout(attach, 50);
        return;
      }

      update();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      resizeObserver = new ResizeObserver(update);
      resizeObserver.observe(articleEl);
    };

    attach();

    return () => {
      window.clearTimeout(retryTimer);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      resizeObserver?.disconnect();
    };
  }, [articleElementId, totalMinutes]);

  return { progressPercent, minutesRemaining };
}