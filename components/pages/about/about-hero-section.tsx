"use client";

import Image from "next/image";
import { useInView } from "motion/react";
import { useRef } from "react";

import { AboutHeroBackground } from "@/components/pages/about/about-hero-background";
import { AboutHeroTeamCarousel } from "@/components/pages/about/about-hero-team-carousel";
import { AboutHeroAscii } from "@/components/pages/about/about-hero-ascii";
import { HeroAsciiSkyDriftShell } from "@/components/shared/hero-ascii-sky-drift-shell";
import { ServicesHeroContentReveal } from "@/components/pages/services/services-hero-content-reveal";
import "@/styles/services-hero-frame.css";
import { LinkTo } from "@/components/shared/link-to";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { aboutPageData } from "@/data/about/page";

/** 920px = 471 copy/CTA + 49 gap + 400 carousel (Figma). */
const HERO_COPY_ROW_PX = 471;
const HERO_GAP_ROW_PX = 49;
const HERO_CAROUSEL_ROW_PX = 400;

export function AboutHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const { hero } = aboutPageData;
  const { breadcrumb, headline, description, cta, carousel, assets } = hero;

  return (
    <section
      ref={sectionRef}
      className="relative isolate grid h-[920px] w-full overflow-hidden bg-[#f5f5f5]"
      style={{
        gridTemplateRows: `${HERO_COPY_ROW_PX}px ${HERO_GAP_ROW_PX}px ${HERO_CAROUSEL_ROW_PX}px`,
        backgroundImage:
          "linear-gradient(180deg, rgba(244, 244, 245, 0.35) 42.693%, rgba(155, 203, 255, 0.35) 100%), linear-gradient(90deg, rgb(245, 245, 245) 0%, rgb(245, 245, 245) 100%)",
      }}
    >
      <div className="absolute inset-0 z-0" aria-hidden>
        <AboutHeroBackground assets={assets} skyOnly />
      </div>

      <div className="absolute inset-0 z-[2]" aria-hidden>
        <AboutHeroBackground assets={assets} sceneOnly />
      </div>

      <HeroAsciiSkyDriftShell
        active={inView}
        className="services-hero-frame-viewport pointer-events-none absolute inset-0 z-[3]"
      >
        <AboutHeroAscii />
      </HeroAsciiSkyDriftShell>

      <ServicesHeroContentReveal
        active={inView}
        className="pointer-events-none relative z-10 row-start-1 mx-auto flex h-[471px] w-full max-w-[812px] flex-col items-center gap-12 overflow-hidden px-4 pt-[110px]"
      >
        <div className="flex w-full shrink-0 flex-col items-center gap-[18px]">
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

          <div className="flex w-full flex-col items-center gap-4">
            <h1 className="max-w-[730px] text-center text-[clamp(2rem,5vw,54px)] font-semibold leading-[1.3] text-black">
              {headline.prefix}{" "}
              <span className="font-script text-brand font-normal not-italic">
                {headline.accentParts.join(" ")}
              </span>
            </h1>
            <p className="max-w-[763px] text-center text-base font-medium leading-[1.35] text-[#343e56]">
              {description}
            </p>
          </div>
        </div>

        <SplitCtaButton
          href={cta.href}
          label={cta.label}
          arrowSrc={assets.ctaArrow}
          buttonBgSrc={assets.ctaButtonBg}
          labelClassName="text-white"
          className="pointer-events-auto shrink-0"
        />
      </ServicesHeroContentReveal>

      <div className="relative z-10 row-start-2 shrink-0" aria-hidden />

      <AboutHeroTeamCarousel
        wideSrc={carousel.wideSrc}
        narrowSrc={carousel.narrowSrc}
        className="relative z-10 row-start-3"
      />
    </section>
  );
}