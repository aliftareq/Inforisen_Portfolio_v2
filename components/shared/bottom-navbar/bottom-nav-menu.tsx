"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

import { LinkTo } from "@/components/shared/link-to";
import type {
  BottomNavbarData,
  BottomNavbarServicesMenu,
} from "@/types/shared/navbar";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const SERVICES_ARROW_PATH =
  "M1.82636 5.47652V9.12753M7.30288 5.47643V3.29435C7.30291 3.17401 7.33861 3.05639 7.40547 2.95635C7.47234 2.8563 7.56737 2.77833 7.67854 2.73229C7.78971 2.68624 7.91204 2.67419 8.03006 2.69766C8.14808 2.72113 8.25649 2.77906 8.34159 2.86414L12.3492 6.87172C12.4633 6.98583 12.5273 7.14058 12.5273 7.30193C12.5273 7.46329 12.4633 7.61803 12.3492 7.73214L8.34159 11.7397C8.25649 11.8248 8.14808 11.8827 8.03006 11.9062C7.91204 11.9297 7.78971 11.9176 7.67854 11.8716C7.56737 11.8255 7.47234 11.7476 7.40547 11.6475C7.33861 11.5475 7.30291 11.4299 7.30288 11.3095V9.12744H3.65188V5.47643H7.30288Z";

const underlineTextClassName = cn(
  "relative inline-block",
  "after:pointer-events-none after:absolute after:left-0 after:-bottom-[3px] after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-[250ms] after:ease-[cubic-bezier(0.22,1,0.36,1)]",
  "[@media(hover:hover)]:group-hover:after:scale-x-100",
  "group-focus-visible:after:scale-x-100",
  "motion-reduce:after:transition-none",
);

function ServicesArrowIcon() {
  return (
    <svg
      viewBox="0 0 15 15"
      width={15}
      height={15}
      className="size-[15px]"
      fill="none"
      aria-hidden
    >
      <path
        d={SERVICES_ARROW_PATH}
        stroke="currentColor"
        strokeWidth={0.730201}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServicesToggleButton({
  onClick,
  rotateBack = false,
  expanded,
  className,
}: {
  onClick: () => void;
  rotateBack?: boolean;
  expanded: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={expanded ? "Close services" : "Open services"}
      aria-expanded={expanded}
      className={cn(
        "flex size-[34px] shrink-0 items-center justify-center rounded-full bg-white p-[2px] text-black shadow-[0_1.8px_3.65px_rgba(0,0,0,0.12)]",
        "transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "[@media(hover:hover)]:hover:scale-105 [@media(hover:hover)]:hover:shadow-[0_2.4px_6px_rgba(0,0,0,0.18)]",
        "motion-reduce:transition-none motion-reduce:hover:scale-100",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black/40",
        className,
      )}
    >
      <span className="flex size-[30px] items-center justify-center rounded-full bg-[#ECEEF0]">
        <motion.span
          initial={false}
          animate={{ rotate: rotateBack ? 180 : 0 }}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 0.28, ease: EASE }
          }
          className="flex items-center justify-center"
        >
          <ServicesArrowIcon />
        </motion.span>
      </span>
    </button>
  );
}

function DashedRule({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-px w-full", className)}
      aria-hidden
      preserveAspectRatio="none"
    >
      <line
        x1="0"
        y1="0.5"
        x2="100%"
        y2="0.5"
        stroke="#FFFFFF"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

function MenuLink({
  href,
  active = false,
  onClick,
  className,
  children,
}: {
  href: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <LinkTo
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group inline-flex max-w-full focus-visible:outline-none",
        active &&
          "rounded-[10px] bg-black/[0.06] px-2.5 py-0.5 -mx-2.5 -my-0.5",
        className,
      )}
    >
      <span className={underlineTextClassName}>{children}</span>
    </LinkTo>
  );
}

type BottomNavMenuBackdropProps = {
  open: boolean;
  onClose: () => void;
};

export function BottomNavMenuBackdrop({
  open,
  onClose,
}: BottomNavMenuBackdropProps) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.button
          key="bottom-nav-menu-backdrop"
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-[45] cursor-default bg-black/35 backdrop-blur-[2px]"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
          onClick={onClose}
        />
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

const cardSurfaceClassName =
  "border border-white bg-[#E5EBF1] shadow-[0_4px_8px_rgba(0,0,0,0.14)] [background-image:radial-gradient(ellipse_120%_80%_at_0%_0%,rgba(255,255,255,0.55),transparent_55%)]";

function ServicesSubmenuCard({
  menu,
  onNavigate,
  className,
  bare = false,
}: {
  menu: BottomNavbarServicesMenu;
  onNavigate: () => void;
  className?: string;
  bare?: boolean;
}) {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "flex w-[294px] max-w-full flex-col",
        !bare && cn("rounded-[24px] px-3 py-6", cardSurfaceClassName),
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-4 text-[16px] font-medium leading-[22px] text-black",
          !bare && "px-3",
        )}
      >
        {menu.items.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <MenuLink
              key={item.href}
              href={item.href}
              active={isActive}
              onClick={onNavigate}
            >
              {item.label}
            </MenuLink>
          );
        })}
      </div>
      <DashedRule className={cn("mt-5", !bare && "mx-3 w-[calc(100%-24px)]")} />
      <MenuLink
        href={menu.allServices.href}
        active={pathname === menu.allServices.href}
        onClick={onNavigate}
        className={cn("mt-5", !bare && "mx-3")}
      >
        <span className="text-[16px] font-medium leading-[22px] text-black">
          {menu.allServices.label}
        </span>
      </MenuLink>
    </div>
  );
}

type BottomNavMenuShellProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: Pick<
    BottomNavbarData,
    "servicesRow" | "menuLinks" | "servicesMenu" | "socials" | "whatsapp"
  >;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  children: ReactNode;
};

export function BottomNavMenuShell({
  open,
  onOpenChange,
  data,
  menuButtonRef,
  children,
}: BottomNavMenuShellProps) {
  const panelId = useId();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [sideBySide, setSideBySide] = useState(false);
  const servicesPinnedRef = useRef(false);
  const hoverCloseTimerRef = useRef<number | null>(null);

  const canHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover)").matches;

  const clearHoverClose = () => {
    if (hoverCloseTimerRef.current) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const openServicesFromHover = () => {
    if (!canHover()) return;
    clearHoverClose();
    setServicesOpen(true);
  };

  const closeServicesFromHover = () => {
    if (!canHover() || servicesPinnedRef.current) return;
    clearHoverClose();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
      hoverCloseTimerRef.current = null;
    }, 220);
  };

  const toggleServices = () => {
    clearHoverClose();
    setServicesOpen((value) => {
      const next = !value;
      servicesPinnedRef.current = next;
      return next;
    });
  };

  const close = useCallback(() => {
    onOpenChange(false);
    setServicesOpen(false);
    servicesPinnedRef.current = false;
    clearHoverClose();
  }, [onOpenChange]);

  useEffect(() => {
    return () => clearHoverClose();
  }, []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1180px)");
    const sync = () => setSideBySide(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!open) {
      setServicesOpen(false);
      servicesPinnedRef.current = false;
      clearHoverClose();
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesPinnedRef.current = false;
        return;
      }
      close();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    let panel: HTMLDivElement | null = null;
    let onKeyDownTrap: ((event: KeyboardEvent) => void) | null = null;

    const frame = window.requestAnimationFrame(() => {
      panel = dialogRef.current;
      const focusables = panel?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      focusables?.[0]?.focus();

      onKeyDownTrap = (event: KeyboardEvent) => {
        if (event.key !== "Tab" || !focusables?.length) return;
        const list = [...focusables];
        const firstEl = list[0];
        const lastEl = list[list.length - 1];
        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      };

      panel?.addEventListener("keydown", onKeyDownTrap);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (panel && onKeyDownTrap) {
        panel.removeEventListener("keydown", onKeyDownTrap);
      }
      menuButtonRef.current?.focus();
    };
  }, [open, close, menuButtonRef, servicesOpen]);

  const cardTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: EASE };

  const submenuTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.24, ease: EASE };

  const itemMotion = (index: number, animateIn: boolean) => {
    if (!animateIn || reduceMotion) {
      return { initial: false as const, animate: { opacity: 1, y: 0 } };
    }
    return {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.03, duration: 0.2, ease: EASE },
    };
  };

  const inCardServices = servicesOpen && !sideBySide;

  const renderLinksBlock = (staggerOn: boolean) => (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3.5">
        <motion.div
          {...itemMotion(0, staggerOn)}
          className="relative h-[23px]"
          onPointerEnter={openServicesFromHover}
          onPointerLeave={closeServicesFromHover}
        >
          <MenuLink
            href={data.servicesRow.href}
            onClick={close}
            className="text-[18px] font-medium leading-[1.3] text-black whitespace-nowrap"
          >
            {data.servicesRow.label}
          </MenuLink>
          <ServicesToggleButton
            className="absolute right-0 -top-[5.5px]"
            expanded={servicesOpen}
            rotateBack={inCardServices}
            onClick={toggleServices}
          />
        </motion.div>

        {data.menuLinks.map((link, index) => {
          const isActive =
            pathname === link.href ||
            (link.href !== "/" && pathname.startsWith(`${link.href}/`));

          return (
            <motion.div key={link.href} {...itemMotion(index + 1, staggerOn)}>
              <MenuLink
                href={link.href}
                active={isActive}
                onClick={close}
                className="text-[18px] font-medium leading-[1.3] text-black whitespace-nowrap"
              >
                {link.label}
              </MenuLink>
            </motion.div>
          );
        })}
      </div>

      <motion.div {...itemMotion(data.menuLinks.length + 1, staggerOn)}>
        <DashedRule />
      </motion.div>

      <motion.div
        {...itemMotion(data.menuLinks.length + 2, staggerOn)}
        className="flex items-start justify-between gap-4"
      >
        <div className="flex min-w-0 flex-col gap-3">
          <p className="text-[14px] font-medium leading-[1.25] text-[#343E56]">
            Follow Us
          </p>
          <div className="flex flex-wrap gap-1.5">
            {data.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.08)]"
              >
                <Image
                  src={social.iconSrc}
                  alt=""
                  width={Math.round(social.iconWidth)}
                  height={Math.round(social.iconHeight)}
                  className="pointer-events-none object-contain"
                  style={{
                    width: social.iconWidth,
                    height: social.iconHeight,
                  }}
                />
              </a>
            ))}
          </div>
        </div>
        <div className="flex w-[154px] shrink-0 flex-col gap-3 text-left">
          <p className="text-[14px] font-medium leading-[1.35] text-[#343E56]">
            {data.whatsapp.label}
          </p>
          <a
            href={data.whatsapp.href}
            className="text-[16px] font-medium leading-[1.35] text-black whitespace-nowrap focus-visible:underline focus-visible:underline-offset-4 focus-visible:outline-none"
          >
            {data.whatsapp.display}
          </a>
        </div>
      </motion.div>
    </div>
  );

  const inCardServicesBody = (
    <div className="flex flex-col gap-5">
      <div
        className="relative h-[23px]"
        onPointerEnter={openServicesFromHover}
        onPointerLeave={closeServicesFromHover}
      >
        <MenuLink
          href={data.servicesRow.href}
          onClick={close}
          className="text-[18px] font-medium leading-[1.3] text-black whitespace-nowrap"
        >
          {data.servicesRow.label}
        </MenuLink>
        <ServicesToggleButton
          className="absolute right-0 -top-[5.5px]"
          expanded
          rotateBack
          onClick={toggleServices}
        />
      </div>
      <ServicesSubmenuCard
        menu={data.servicesMenu}
        onNavigate={close}
        bare
        className="w-full"
      />
    </div>
  );

  return (
    <div className="relative w-full">
      <AnimatePresence>
        {open ? (
          <div
            key="menu-layer"
            ref={dialogRef}
            className="pointer-events-none absolute -inset-x-1 bottom-[-12px] top-auto z-0 sm:-inset-x-[13px]"
          >
            <motion.div
              id="bottom-nav-menu"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${panelId}-title`}
              className={cn(
                "pointer-events-none relative font-sans antialiased tracking-[-0.005em]",
                "max-h-[calc(100dvh-max(1.5rem,calc(env(safe-area-inset-bottom)+0.75rem))-12px-24px)] overflow-y-auto overflow-x-hidden rounded-[24px] px-3 pb-3 pt-6",
                cardSurfaceClassName,
              )}
              style={{ transformOrigin: "bottom center" }}
              initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }
              }
              transition={cardTransition}
            >
              <p id={`${panelId}-title`} className="sr-only">
                Navigation menu
              </p>

              <div
                className="pointer-events-auto px-3"
                onPointerEnter={servicesOpen ? openServicesFromHover : undefined}
                onPointerLeave={servicesOpen ? closeServicesFromHover : undefined}
              >
                <AnimatePresence mode="wait">
                  {inCardServices ? (
                    <motion.div
                      key="services"
                      initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, x: 16 }}
                      transition={{ duration: 0.28, ease: EASE }}
                    >
                      {inCardServicesBody}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="main"
                      exit={
                        reduceMotion ? undefined : { opacity: 0, x: -8 }
                      }
                    >
                      {renderLinksBlock(true)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="h-7 shrink-0" aria-hidden />
              <div className="h-3.5 shrink-0" aria-hidden />
              <div className="h-[92px] shrink-0" aria-hidden />
            </motion.div>

            <AnimatePresence>
              {sideBySide && servicesOpen ? (
                <motion.div
                  key="services-side"
                  className="pointer-events-auto absolute left-[calc(100%+16px)] top-0 w-[294px] font-sans antialiased tracking-[-0.005em]"
                  onPointerEnter={openServicesFromHover}
                  onPointerLeave={closeServicesFromHover}
                  initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -8 }}
                  transition={submenuTransition}
                >
                  <ServicesSubmenuCard
                    menu={data.servicesMenu}
                    onNavigate={close}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        ) : null}
      </AnimatePresence>

      <div className="relative z-10">{children}</div>
    </div>
  );
}