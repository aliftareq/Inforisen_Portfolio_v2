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
import type { LegalPageData } from "@/types/legal/page";
import type { AboutPageData } from "@/types/about/page";
import "@/styles/services-hero-frame.css";

type LegalHeroSectionProps = {
  data: LegalPageData["hero"];
  assets: LegalPageData["assets"];
};

export function LegalHeroSection({ data, assets }: LegalHeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const { breadcrumb, headline, description, lastUpdatedLabel } = data;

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
      className="sky-hero relative isolate grid h-[min(920px,100svh)] min-h-[640px] w-full overflow-x-clip overflow-y-visible bg-[#f5f5f5] sm:h-[920px] sm:min-h-0"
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
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[796px] flex-col items-center gap-5 px-4 pt-[max(6.5rem,calc(env(safe-area-inset-top)+5rem))] sm:pt-[160px]"
      >
        <div className="flex w-full flex-col items-center gap-5 sm:gap-6">
          <div className="pointer-events-auto rounded-lg bg-white px-4 py-2">
            <div className="flex items-center gap-1 text-base font-medium leading-[1.35]">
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

          <div className="flex w-full flex-col items-center gap-11">
            <div className="flex w-full flex-col items-center gap-4">
              <h1 className="max-w-[796px] text-center text-[clamp(2rem,5vw,54px)] font-semibold leading-[1.3] text-black">
                {headline.prefix}{" "}
                <HeadingScriptAccent>
              {headline.accentPart}
            </HeadingScriptAccent>
              </h1>
              <p className="max-w-[764px] text-center text-base font-medium leading-[1.35] text-[#343e56]">
                {description}
              </p>
            </div>
            <p className="text-xl font-medium leading-[1.5] whitespace-nowrap text-[#007aff]">
              {lastUpdatedLabel}
            </p>
          </div>
        </div>
      </ServicesHeroContentReveal>

      <SkyHeroBottomBlend />
    </section>
  );
}
