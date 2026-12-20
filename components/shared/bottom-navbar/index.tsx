"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

import {
  BottomNavChrome,
  BOTTOM_NAV_FRAME_HEIGHT_PX,
} from "@/components/shared/bottom-navbar/bottom-nav-chrome";
import {
  BottomNavMenuBackdrop,
  BottomNavMenuShell,
} from "@/components/shared/bottom-navbar/bottom-nav-menu";
import { BottomNavMenuIcon } from "@/components/shared/bottom-navbar/bottom-nav-menu-icon";
import {
  BottomNavPill,
  BottomNavPillButton,
  bottomNavLabelClassName,
} from "@/components/shared/bottom-navbar/bottom-nav-pill";
import { BottomNavScrollButton } from "@/components/shared/bottom-navbar/bottom-nav-scroll-button";
import { LinkTo } from "@/components/shared/link-to";
import { RobotEyes } from "@/components/shared/robot-eyes";
import { bottomNavbarData } from "@/data/shared/navbar";
import { useBottomNavChrome } from "@/hooks/use-bottom-nav-chrome";
import { cn } from "@/lib/utils";

const MOBILE_KEYBOARD_MAX_PX = 767;

function isFormField(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return target.matches("input, textarea, select, [contenteditable='true']");
}

type BottomNavbarProps = {
  className?: string;
  entranceMotion?: boolean;
  revealAfterHero?: boolean;
};

function useBarWidth(shellRef: RefObject<HTMLDivElement | null>) {
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const el = shellRef.current;
    if (!el) return;

    const measure = () => {
      const next = Math.floor(el.getBoundingClientRect().width);
      if (next > 0) setWidth(next);
    };

    measure();
    const observer = new ResizeObserver(() => measure());
    observer.observe(el);
    return () => observer.disconnect();
  }, [shellRef]);

  return width;
}

function useMobileKeyboardOpen() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const mobile = window.innerWidth < MOBILE_KEYBOARD_MAX_PX + 1;
      setOpen(mobile && isFormField(document.activeElement));
    };

    const onFocusIn = (event: FocusEvent) => {
      if (window.innerWidth >= MOBILE_KEYBOARD_MAX_PX + 1) return;
      if (isFormField(event.target)) setOpen(true);
    };

    const onFocusOut = () => {
      window.requestAnimationFrame(sync);
    };

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    window.addEventListener("resize", sync);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return open;
}

export function BottomNavbar({
  className,
  entranceMotion = false,
  revealAfterHero = false,
}: BottomNavbarProps) {
  const {
    projects,
    cta,
    menuLinks,
    servicesRow,
    servicesMenu,
    socials,
    whatsapp,
  } = bottomNavbarData;
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pastHero, onDarkSurface } = useBottomNavChrome({ revealAfterHero });
  const shellRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const barWidth = useBarWidth(shellRef);
  const keyboardOpen = useMobileKeyboardOpen();
  const measured = barWidth > 0;

  const isVisible = (!revealAfterHero || pastHero) && !keyboardOpen;
  const chromeVariant = onDarkSurface ? "on-dark" : "default";
  const menuVisible = menuOpen && isVisible;

  const projectsActive =
    pathname === projects.href || pathname.startsWith(`${projects.href}/`);

  const useMotionVisibility = entranceMotion && !reduceMotion;

  const navClassName = cn(
    "pointer-events-none fixed inset-x-0 bottom-0 z-50 flex w-full justify-center",
    "px-2 pb-[max(1.5rem,calc(env(safe-area-inset-bottom)+0.75rem))]",
    "sm:px-[max(1rem,calc((100%-520px)/2))]",
    "lg:px-[max(1rem,calc((100%-640px)/2))]",
    !useMotionVisibility &&
      "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
    !isVisible && "pointer-events-none translate-y-[110%] opacity-0",
    !measured && "opacity-0",
    className,
  );

  const shellClassName =
    "pointer-events-auto relative w-full max-w-[min(calc(100vw-16px),520px)] lg:max-w-[640px]";

  const barInterior = (
    <div
      data-bottom-nav-bar=""
      className="relative w-full"
      style={{ height: BOTTOM_NAV_FRAME_HEIGHT_PX }}
    >
      <BottomNavChrome width={barWidth} variant={chromeVariant} />
      <BottomNavScrollButton
        chromeVariant={chromeVariant}
        menuOpen={menuVisible}
      />

      <div
        className={cn(
          "absolute inset-x-[7px] z-30 grid w-[calc(100%-14px)] grid-cols-[minmax(0,1fr)_80px_minmax(0,1fr)] items-center",
          "bottom-[7px] h-[44px] max-[399px]:bottom-[7px] max-[399px]:h-[44px]",
          "sm:top-[38px] sm:bottom-auto sm:h-[46px] sm:grid-cols-[minmax(0,1fr)_100px_minmax(0,1fr)]",
        )}
      >
        <div className="flex min-w-0 items-center gap-1 overflow-visible">
          <BottomNavPillButton
            ref={menuButtonRef}
            className="aspect-square w-10 max-w-10 shrink-0 p-0 max-[339px]:w-[38px] max-[339px]:max-w-[38px] sm:size-[46px] sm:max-w-[46px]"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="bottom-nav-menu"
            aria-haspopup="dialog"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <BottomNavMenuIcon open={menuOpen} />
          </BottomNavPillButton>

          <LinkTo href={projects.href} className="shrink-0">
            <BottomNavPill
              className={cn(
                "shrink-0 px-3 max-[399px]:px-3 sm:min-w-[96px] sm:px-4",
                projectsActive && "opacity-95",
              )}
            >
              <span className={bottomNavLabelClassName}>{projects.label}</span>
            </BottomNavPill>
          </LinkTo>
        </div>

        <div aria-hidden />

        <div className="flex justify-end overflow-visible">
          <LinkTo href={cta.href} className="shrink-0 overflow-visible">
            <BottomNavPill className="shrink-0 !overflow-visible pl-2 pr-2.5 max-[399px]:pl-2 max-[399px]:pr-2.5 sm:w-[145px] sm:pl-[10px] sm:pr-3">
              <span className="flex shrink-0 items-center justify-end gap-[5px] overflow-visible whitespace-nowrap sm:gap-1.5">
                <span className="relative hidden min-[340px]:flex h-[23px] w-[26px] shrink-0 items-center justify-center overflow-visible max-[399px]:flex sm:h-[26px] sm:w-[30px]">
                  <span className="max-[399px]:scale-[0.92] sm:scale-100">
                    <RobotEyes size={26} />
                  </span>
                </span>
                <span className={bottomNavLabelClassName}>{cta.label}</span>
              </span>
            </BottomNavPill>
          </LinkTo>
        </div>
      </div>
    </div>
  );

  const content = (
    <>
      <BottomNavMenuBackdrop
        open={menuVisible}
        onClose={() => setMenuOpen(false)}
      />

      <div
        ref={shellRef}
        className={cn(shellClassName, menuVisible && "overflow-visible")}
      >
        <BottomNavMenuShell
          open={menuVisible}
          onOpenChange={setMenuOpen}
          menuButtonRef={menuButtonRef}
          data={{
            servicesRow,
            menuLinks,
            servicesMenu,
            socials,
            whatsapp,
          }}
        >
          {barInterior}
        </BottomNavMenuShell>
      </div>
    </>
  );

  const motionProps = useMotionVisibility
    ? {
        initial: { opacity: 0, y: 96 },
        animate:
          isVisible && measured
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: isVisible ? 0 : 96 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      }
    : undefined;

  if (motionProps) {
    return (
      <motion.nav
        aria-label="Primary"
        className={navClassName}
        aria-hidden={!isVisible}
        {...motionProps}
      >
        {content}
      </motion.nav>
    );
  }

  return (
    <nav
      aria-label="Primary"
      className={navClassName}
      aria-hidden={!isVisible}
    >
      {content}
    </nav>
  );
}