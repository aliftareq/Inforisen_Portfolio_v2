"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import type { BottomNavChromeVariant } from "@/components/shared/bottom-navbar/bottom-nav-chrome";
import { BOTTOM_NAV_HOME_ICON_PATH } from "@/lib/build-bottom-nav-bar-path";
import { cn } from "@/lib/utils";

const SMOOTH_SCROLL_LOCK_MS = 900;
const SHORT_PAGE_SLACK_PX = 80;

function pageScrollRoom() {
  return document.documentElement.scrollHeight - window.innerHeight;
}

function scrollPage(top: number, behavior: ScrollBehavior) {
  window.scrollTo({ top, behavior });
}

type BottomNavScrollButtonProps = {
  className?: string;
  chromeVariant?: BottomNavChromeVariant;
  menuOpen?: boolean;
};

export function BottomNavScrollButton({
  className,
  chromeVariant = "default",
  menuOpen = false,
}: BottomNavScrollButtonProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const scrollLockRef = useRef(false);
  const scrollLockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const [scrollable, setScrollable] = useState(true);
  const [towardTop, setTowardTop] = useState(false);

  const clearScrollLock = useCallback(() => {
    scrollLockRef.current = false;
    if (scrollLockTimerRef.current) {
      clearTimeout(scrollLockTimerRef.current);
      scrollLockTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const readScroll = () => {
      const room = pageScrollRoom();
      setScrollable(room >= SHORT_PAGE_SLACK_PX);
      setTowardTop(window.scrollY > room / 2);
    };

    clearScrollLock();
    readScroll();
    const frame = window.requestAnimationFrame(readScroll);

    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", readScroll, { passive: true });
    window.addEventListener("load", readScroll);

    const observer = new ResizeObserver(() => readScroll());
    observer.observe(document.body);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", readScroll);
      window.removeEventListener("load", readScroll);
      observer.disconnect();
      clearScrollLock();
    };
  }, [pathname, clearScrollLock]);

  const onClick = useCallback(() => {
    if (!scrollable || scrollLockRef.current) return;

    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";
    const room = pageScrollRoom();

    if (!reduceMotion) {
      scrollLockRef.current = true;
      if (scrollLockTimerRef.current) {
        clearTimeout(scrollLockTimerRef.current);
      }
      scrollLockTimerRef.current = setTimeout(() => {
        scrollLockRef.current = false;
        scrollLockTimerRef.current = null;
      }, SMOOTH_SCROLL_LOCK_MS);
    }

    scrollPage(towardTop ? 0 : room, behavior);
  }, [reduceMotion, scrollable, towardTop]);

  const jumpPx = towardTop ? -4 : 4;
  const iconColor = chromeVariant === "on-dark" ? "#202020" : "#FFFFFF";
  const focusOutline =
    chromeVariant === "on-dark"
      ? "focus-visible:outline-black/50"
      : "focus-visible:outline-white/80";

  const bounce =
    reduceMotion || menuOpen || !scrollable
      ? undefined
      : {
          y: [0, jumpPx, 0],
        };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={
        !scrollable
          ? "Page is not scrollable"
          : towardTop
            ? "Scroll to top"
            : "Scroll to bottom"
      }
      aria-disabled={!scrollable}
      className={cn(
        "absolute left-1/2 top-[-2px] z-20 flex h-[67px] w-[68px] min-h-11 min-w-11 -translate-x-1/2 items-center justify-center bg-transparent",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        focusOutline,
        !scrollable && "cursor-default",
        className,
      )}
      animate={bounce}
      transition={
        reduceMotion || menuOpen || !scrollable
          ? undefined
          : {
              y: {
                duration: 1.1,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }
      }
      whileTap={reduceMotion || !scrollable ? undefined : { scale: 0.92 }}
    >
      <svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        className="pointer-events-none shrink-0"
        aria-hidden
      >
        <path d={BOTTOM_NAV_HOME_ICON_PATH} fill={iconColor} />
      </svg>
    </motion.button>
  );
}
