"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { FadeSlideIn } from "@/components/shared/fade-slide-in";
import { LogoMark } from "@/components/shared/logo-mark";
import { LinkTo } from "@/components/shared/link-to";
import { navbarData } from "@/data/shared/navbar";
import type { NavbarVariant } from "@/types/shared/navbar";
import { cn } from "@/lib/utils";

type NavbarProps = {
  className?: string;
  variant?: NavbarVariant;
  /** Sticks to viewport top while scrolling; overlay variant gains glass chrome off the hero */
  sticky?: boolean;
  /** Logo slides from left, CTA from right on first paint (home hero) */
  entranceMotion?: boolean;
};

export function Navbar({
  className,
  variant = "default",
  sticky = false,
  entranceMotion = false,
}: NavbarProps) {
  const { logo, links, cta } = navbarData;
  const isOverlay = variant === "overlay";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (!sticky) return;

    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sticky]);

  const useOverlayChrome = isOverlay && !(sticky && isScrolled);

  return (
    <header
      className={cn(
        "flex w-full justify-center px-6 pt-9 pb-3 sm:px-10",
        sticky && "sticky top-0 z-[60] bg-transparent",
        !sticky && isOverlay && "absolute inset-x-0 top-0 z-50 bg-transparent",
        !sticky && !isOverlay && "relative bg-white",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-full max-w-[1320px] items-center justify-between lg:w-[1320px] lg:max-w-[1320px]",
          !(sticky && isScrolled) && "lg:h-[54px]",
          sticky &&
            isScrolled &&
            "min-h-[54px] rounded-2xl border border-white/50 bg-white/20 px-4 py-3 shadow-[0_8px_32px_rgba(15,23,42,0.08)] backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow,backdrop-filter]",
        )}
      >
        {entranceMotion ? (
          <FadeSlideIn direction="left" delay={0.08} duration={0.8}>
            <LinkTo
              href={logo.href}
              className="relative flex shrink-0 items-center gap-2"
              aria-label={logo.alt}
            >
              <LogoMark priority />
              <Image
                src={
                  useOverlayChrome
                    ? "/images/shared/footer-wordmark.png"
                    : logo.wordmarkSrc
                }
                alt={logo.alt}
                width={163}
                height={38}
                className={cn(
                  "h-[38px] w-[163px] object-cover",
                  useOverlayChrome ? "object-left" : "brightness-0",
                )}
                priority
              />
            </LinkTo>
          </FadeSlideIn>
        ) : (
          <LinkTo
            href={logo.href}
            className="relative flex shrink-0 items-center gap-2"
            aria-label={logo.alt}
          >
            <LogoMark priority />
            <Image
              src={
                useOverlayChrome
                  ? "/images/shared/footer-wordmark.png"
                  : logo.wordmarkSrc
              }
              alt={logo.alt}
              width={163}
              height={38}
              className={cn(
                "h-[38px] w-[163px] object-cover",
                useOverlayChrome ? "object-left" : "brightness-0",
              )}
              priority
            />
          </LinkTo>
        )}

        {links.length > 0 ? (
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <LinkTo
                key={link.href}
                href={link.href}
                className="text-[18px] font-[510] leading-[1.3] text-[#202020] transition-opacity hover:opacity-70"
              >
                {link.label}
              </LinkTo>
            ))}
          </nav>
        ) : null}

        {entranceMotion ? (
          <FadeSlideIn direction="right" delay={0.16} duration={0.8}>
            <LinkTo
              href={cta.href}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-[11.435px] bg-white",
                "py-3 pl-3 pr-3.5",
                "shadow-[0_4.447px_6.671px_rgba(0,0,0,0.16)]",
                "transition-shadow hover:shadow-[0_6px_10px_rgba(0,0,0,0.18)]",
              )}
            >
              <span className="relative h-[30px] w-[36.687px] shrink-0 overflow-hidden">
                <Image
                  src={cta.iconSrc}
                  alt=""
                  width={57}
                  height={38}
                  className="pointer-events-none absolute top-[-13.87%] left-[-27.5%] h-[127.02%] w-[155.31%] max-w-none object-cover"
                />
              </span>
              <span className="whitespace-nowrap text-[18px] font-[510] leading-[1.3] text-[#202020]">
                {cta.label}
              </span>
            </LinkTo>
          </FadeSlideIn>
        ) : (
          <LinkTo
            href={cta.href}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-[11.435px] bg-white",
              "py-3 pl-3 pr-3.5",
              "shadow-[0_4.447px_6.671px_rgba(0,0,0,0.16)]",
              "transition-shadow hover:shadow-[0_6px_10px_rgba(0,0,0,0.18)]",
            )}
          >
            <span className="relative h-[30px] w-[36.687px] shrink-0 overflow-hidden">
              <Image
                src={cta.iconSrc}
                alt=""
                width={57}
                height={38}
                className="pointer-events-none absolute top-[-13.87%] left-[-27.5%] h-[127.02%] w-[155.31%] max-w-none object-cover"
              />
            </span>
            <span className="whitespace-nowrap text-[18px] font-[510] leading-[1.3] text-[#202020]">
              {cta.label}
            </span>
          </LinkTo>
        )}
      </div>
    </header>
  );
}
