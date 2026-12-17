"use client";

import Image from "next/image";
import { useInView } from "motion/react";
import { useRef } from "react";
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

export function CareersHeroSection({ hero }: CareersHeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const { breadcrumb, headline, assets } = hero;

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
      className="sky-hero relative isolate grid h-[min(100svh,720px)] min-h-[min(100svh,520px)] w-full overflow-x-clip overflow-y-visible bg-[#f5f5f5] sm:h-[min(920px,100svh)] sm:min-h-[560px] lg:h-[920px] lg:min-h-0"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(244, 244, 245, 0.35) 42.693%, rgba(155, 203, 255, 0.35) 100%), linear-gradient(90deg, rgb(245, 245, 245) 0%, rgb(245, 245, 245) 100%)",
      }}
    >
      <div className="absolute inset-0 z-0" aria-hidden>
        <AboutHeroBackground assets={backgroundAssets} skyOnly />
      </div>
      <div className="absolute inset-0 z-[2]" aria-hidden>
        <AboutHeroBackground assets={backgroundAssets} sceneOnly />
      </div>
      <HeroAsciiFrameShell
        active={inView}
        className="services-hero-frame-viewport pointer-events-none absolute inset-0 z-[3]"
      >
        <SkyHeroAscii />
      </HeroAsciiFrameShell>

      <ServicesHeroContentReveal
        active={inView}
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[634px] flex-col items-center px-4 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] sm:pt-[max(6.5rem,calc(env(safe-area-inset-top)+5rem))] sm:px-6 lg:pt-[160px]"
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
          <h1 className="text-center text-[clamp(1.75rem,6vw,48px)] font-semibold leading-[1.25] text-black sm:leading-[1.3]">
            {headline.prefix}{" "}
            <HeadingScriptAccent>
              {headline.accentPart}
            </HeadingScriptAccent>
          </h1>
        </div>
      </ServicesHeroContentReveal>

      <SkyHeroBottomBlend />
    </section>
  );
}