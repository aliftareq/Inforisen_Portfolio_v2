"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { FadeSlideIn } from "@/components/shared/fade-slide-in";
import { LogoMark } from "@/components/shared/logo-mark";
import { LinkTo } from "@/components/shared/link-to";
import { RobotEyes } from "@/components/shared/robot-eyes";
import { navbarData } from "@/data/shared/navbar";
import type { NavbarVariant } from "@/types/shared/navbar";
import { cn } from "@/lib/utils";

type NavbarProps = {
  className?: string;
  variant?: NavbarVariant;
  /** Sticks to viewport top while scrolling; overlay variant gains glass chrome off the hero */
  sticky?: boolean;
  /** Absolute transparent bar over page content (e.g. services hero) without overlay wordmark */
  floating?: boolean;
  /** Logo slides from left, CTA from right on first paint (home hero) */
  entranceMotion?: boolean;
};

export function Navbar({
  className,
  variant = "default",
  sticky = false,
  floating = false,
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

  const logoLinkClassName = cn(
    "relative flex shrink-0 items-center gap-2",
    "max-lg:origin-left max-lg:scale-[0.82] max-lg:gap-1.5",
  );

  const ctaLinkClassName = cn(
    "flex shrink-0 items-center gap-2 rounded-[11.435px] bg-white",
    "py-3 pl-3 pr-3.5",
    "shadow-[0_4.447px_6.671px_rgba(0,0,0,0.16)]",
    "transition-shadow hover:shadow-[0_6px_10px_rgba(0,0,0,0.18)]",
    "max-lg:gap-0 max-lg:p-2.5",
  );

  const logoLockup = (
    <LinkTo
      href={logo.href}
      className={logoLinkClassName}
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
          useOverlayChrome && "object-left",
        )}
        priority
      />
    </LinkTo>
  );

  const ctaLink = (
    <LinkTo href={cta.href} className={ctaLinkClassName}>
      <span className="relative flex h-[37px] w-[42px] shrink-0 items-center justify-center overflow-visible">
        <RobotEyes size={42} />
      </span>
      <span className="text-18-l-medium max-lg:hidden whitespace-nowrap">
        {cta.label}
      </span>
      <span className="sr-only lg:hidden">{cta.label}</span>
    </LinkTo>
  );

  return (
    <header
      className={cn(
        "flex w-full justify-center px-6 pb-3 pt-[max(1.125rem,env(safe-area-inset-top))] sm:px-10 lg:pt-9",
        sticky && "sticky top-0 z-[60] bg-transparent",
        floating && "absolute inset-x-0 top-0 z-50 bg-transparent",
        !sticky &&
          !floating &&
          isOverlay &&
          "absolute inset-x-0 top-0 z-50 bg-transparent",
        !sticky && !floating && !isOverlay && "relative bg-white",
        className,
      )}
    >
      <div className="flex w-full max-w-[1320px] items-center justify-between lg:h-[54px] lg:w-[1320px] lg:max-w-[1320px]">
        {entranceMotion ? (
          <FadeSlideIn direction="left" delay={0.08} duration={0.8}>
            {logoLockup}
          </FadeSlideIn>
        ) : (
          logoLockup
        )}

        {links.length > 0 ? (
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <LinkTo
                key={link.href}
                href={link.href}
                className="text-[18px] font-headline leading-[1.3] text-[#202020] transition-opacity hover:opacity-70"
              >
                {link.label}
              </LinkTo>
            ))}
          </nav>
        ) : null}

        {entranceMotion ? (
          <FadeSlideIn direction="right" delay={0.16} duration={0.8}>
            {ctaLink}
          </FadeSlideIn>
        ) : (
          ctaLink
        )}
      </div>
    </header>
  );
}
