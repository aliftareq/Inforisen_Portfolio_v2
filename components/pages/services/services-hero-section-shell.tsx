"use client";

import Image from "next/image";
import { useInView } from "motion/react";
import { useRef } from "react";

import { ServicesHeroAscii } from "@/components/pages/services/services-hero-ascii";
import { ServicesHeroFrameBackground } from "@/components/pages/services/services-hero-frame-background";
import { ServicesHeroContentReveal } from "@/components/pages/services/services-hero-content-reveal";
import { DropPills } from "@/components/drop-pills";
import { ServicesHeroPillBubble } from "@/components/pages/services/services-hero-pill-bubble";
import { HeroAsciiSkyDriftShell } from "@/components/shared/hero-ascii-sky-drift-shell";
import "@/styles/services-hero-frame.css";
import "@/styles/services-page-hero.css";
import { LinkTo } from "@/components/shared/link-to";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import {
  scalePillTopPx,
  servicesHeroPillTopOffset,
} from "@/lib/services/hero-pill-layout";
import type { ServicesHeroData, ServicesHeroPill } from "@/types/services/page";

type ServicesHeroSectionShellProps = {
  hero: ServicesHeroData;
  frameMarkup: string;
};

export function ServicesHeroSectionShell({
  hero,
  frameMarkup,
}: ServicesHeroSectionShellProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.22 });

  const { breadcrumb, headline, description, cta, pills, assets } = hero;

  return (
    <section
      ref={sectionRef}
      className="services-page-hero relative isolate grid h-[882px] w-full overflow-x-clip overflow-y-visible bg-[#f5f5f5]"
    >
      <ServicesHeroFrameBackground frameMarkup={frameMarkup} inView={inView} />

      <HeroAsciiSkyDriftShell
        active={inView}
        className="services-hero-frame-viewport pointer-events-none absolute inset-0 z-[3]"
      >
        <ServicesHeroAscii />
      </HeroAsciiSkyDriftShell>

      <HeroPillsLayer pills={pills} active={inView} />

      <ServicesHeroContentReveal
        active={inView}
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[812px] flex-col items-center gap-12 pt-[153px]"
      >
        <div className="flex w-full flex-col items-center gap-[18px]">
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
            <h1 className="services-hero-title w-full max-w-[620px] max-lg:text-[length:clamp(2rem,5vw,3.375rem)]">
              {headline.prefix}{" "}
              {headline.accentParts.map((part, index) => (
                <span key={part}>
                  <span className="services-hero-title-accent not-italic">
                    {part}
                  </span>
                  {index < headline.accentParts.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p className="max-w-[796px] text-center text-base font-medium leading-[1.35] text-[#343e56]">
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
          className="pointer-events-auto"
        />
      </ServicesHeroContentReveal>

      <MobileHeroPills pills={pills} active={inView} />
    </section>
  );
}

function HeroPillsLayer({
  pills,
  active,
}: {
  pills: ServicesHeroPill[];
  active: boolean;
}) {
  const topOffset = servicesHeroPillTopOffset(pills);
  return (
    <DropPills
      active={active}
      pills={pills.map((p) => ({
        label: p.label,
        x: p.offsetX,
        y:
          scalePillTopPx(p.topPx) +
          topOffset +
          (p.rotationDeg && p.boxHeightPx ? p.boxHeightPx : 54) / 2,
        rotate: p.rotationDeg,
      }))}
    />
  );
}

function MobileHeroPills({
  pills,
  active,
}: {
  pills: ServicesHeroPill[];
  active: boolean;
}) {
  return (
    <div className="relative z-10 mx-auto mt-4 flex flex-wrap justify-center gap-2 px-4 pb-8 lg:hidden">
      {pills.map((pill, index) => (
        <ServicesHeroPillBubble
          key={pill.label}
          active={active}
          index={index}
          fallDistancePx={72 + (index % 3) * 20}
        >
          <span className="inline-flex h-11 items-center rounded-full bg-white/65 px-4 text-sm font-medium text-[#13203b] shadow-[0px_0.9px_1px_rgba(101,76,255,0.04)] backdrop-blur-[30px]">
            {pill.label}
          </span>
        </ServicesHeroPillBubble>
      ))}
    </div>
  );
}