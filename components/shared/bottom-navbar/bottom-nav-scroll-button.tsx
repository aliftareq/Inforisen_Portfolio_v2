"use client";

import { motion, useReducedMotion } from "motion/react";
import { useCallback, useRef } from "react";

import type { BottomNavChromeVariant } from "@/components/shared/bottom-navbar/bottom-nav-chrome";
import { BOTTOM_NAV_HOME_ICON_PATH } from "@/lib/build-bottom-nav-bar-path";
import { cn } from "@/lib/utils";

const SMOOTH_SCROLL_LOCK_MS = 900;

function scrollToHero(behavior: ScrollBehavior) {
  const hero = document.getElementById("home-hero");
  if (hero) {
    hero.scrollIntoView({ behavior, block: "start" });
    return;
  }

  window.scrollTo({ top: 0, behavior });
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
  const reduceMotion = useReducedMotion();
  const scrollLockRef = useRef(false);
  const scrollLockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const onClick = useCallback(() => {
    if (scrollLockRef.current) return;

    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";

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

    scrollToHero(behavior);
  }, [reduceMotion]);

  const jumpPx = -4;
  const iconColor = chromeVariant === "on-dark" ? "#202020" : "#FFFFFF";
  const focusOutline =
    chromeVariant === "on-dark"
      ? "focus-visible:outline-black/50"
      : "focus-visible:outline-white/80";

  const bounce =
    reduceMotion || menuOpen
      ? undefined
      : {
          y: [0, jumpPx, 0],
        };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Back to hero"
      className={cn(
        "absolute left-1/2 top-[-2px] z-20 flex h-[67px] w-[68px] min-h-11 min-w-11 -translate-x-1/2 items-center justify-center bg-transparent",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        focusOutline,
        className,
      )}
      animate={bounce}
      transition={
        reduceMotion || menuOpen
          ? undefined
          : {
              y: {
                duration: 1.1,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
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