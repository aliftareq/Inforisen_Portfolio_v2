"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { HeroAsciiFrameShell } from "@/components/shared/hero-ascii-frame-shell";
import { SkyHeroAscii } from "@/components/shared/sky-hero-ascii";
import { AboutHeroBackground } from "@/components/pages/about/about-hero-background";
import { ServicesHeroContentReveal } from "@/components/pages/services/services-hero-content-reveal";
import { LinkTo } from "@/components/shared/link-to";
import { SkyHeroBottomBlend } from "@/components/shared/sky-hero-bottom-blend";
import type { CareersPageData } from "@/types/careers/page";
import type { AboutPageData } from "@/types/about/page";
import "@/styles/services-hero-frame.css";

type CareersHeroSectionProps = {
  hero: CareersPageData["hero"];
};

const easeOut = [0.22, 1, 0.36, 1] as const;
/** After copy rise begins (~0.32s), mount sky + ASCII */
const HERO_VISUAL_DELAY_MS = 580;

export function CareersHeroSection({ hero }: CareersHeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();
  const [heroVisualActive, setHeroVisualActive] = useState(false);
  const { breadcrumb, headline, assets } = hero;

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setHeroVisualActive(true);
      return;
    }
    const timer = window.setTimeout(
      () => setHeroVisualActive(true),
      HERO_VISUAL_DELAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [inView, reduceMotion]);

  const backgroundAssets: AboutPageData["hero"]["assets"] = {
    skyEllipses: assets.skyEllipses,
    heroBackground: assets.heroBackground,
    breadcrumbArrow: assets.breadcrumbArrow,
    ctaArrow: "",
    ctaButtonBg: "",
  };

  return (
    <section
      ref={sectionRef}
      className="sky-hero careers-hero relative isolate grid h-[clamp(23rem,50svh,30rem)] min-h-0 w-full overflow-x-clip overflow-y-visible bg-[#f5f5f5] sm:h-[clamp(28rem,54svh,36rem)] lg:h-[920px] lg:min-h-0"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(244, 244, 245, 0.35) 42.693%, rgba(155, 203, 255, 0.35) 100%), linear-gradient(90deg, rgb(245, 245, 245) 0%, rgb(245, 245, 245) 100%)",
      }}
    >
      <motion.div
        className="absolute inset-0 z-0"
        aria-hidden
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: heroVisualActive || reduceMotion ? 1 : 0 }}
        transition={{ duration: 1.2, ease: easeOut }}
      >
        <AboutHeroBackground assets={backgroundAssets} skyOnly />
      </motion.div>
      <motion.div
        className="absolute inset-0 z-[2]"
        aria-hidden
        initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
        animate={
          heroVisualActive || reduceMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.98 }
        }
        transition={{ duration: 1.15, ease: easeOut }}
      >
        <AboutHeroBackground assets={backgroundAssets} sceneOnly />
      </motion.div>
      <HeroAsciiFrameShell
        active={heroVisualActive || Boolean(reduceMotion)}
        className="services-hero-frame-viewport pointer-events-none absolute inset-0 z-[3]"
      >
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: heroVisualActive || reduceMotion ? 1 : 0 }}
          transition={{ duration: 1.05, ease: easeOut }}
        >
          <SkyHeroAscii />
        </motion.div>
      </HeroAsciiFrameShell>

      <ServicesHeroContentReveal
        active={inView}
        className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[634px] flex-col items-center px-4 pb-2 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] sm:px-6 sm:pb-4 sm:pt-[max(6.5rem,calc(env(safe-area-inset-top)+5rem))] lg:pb-0 lg:pt-[160px]"
      >
        <div className="flex w-full flex-col items-center gap-4 sm:gap-5">
          <div className="pointer-events-auto max-w-full rounded-lg bg-white px-3 py-2 sm:px-4">
            <div className="flex flex-wrap items-center gap-1 text-sm font-medium leading-[1.35] sm:text-base">
              <LinkTo href={breadcrumb.homeHref} className="text-[#888e9c]">
                Home
              </LinkTo>
              <span className="flex size-4 shrink-0 items-center justify-center">
                <Image
                  src={assets.breadcrumbArrow}
                  alt=""
                  width={9}
                  height={5}
                  className="-rotate-90"
                />
              </span>
              <span className="text-brand">{breadcrumb.currentLabel}</span>
            </div>
          </div>
          <h1 className="services-hero-title w-full max-w-[634px] max-lg:text-[length:clamp(1.75rem,6vw,3.375rem)]">
            <span className="block font-semibold lg:whitespace-nowrap">
              {headline.prefix}
            </span>
            <HeadingScriptAccent className="block">
              {headline.accentPart}
            </HeadingScriptAccent>
          </h1>
        </div>
      </ServicesHeroContentReveal>

      <SkyHeroBottomBlend />
    </section>
  );
}