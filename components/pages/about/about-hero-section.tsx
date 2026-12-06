"use client";

import Image from "next/image";
import { useInView } from "motion/react";
import { useRef } from "react";

import { AboutHeroTeamCarousel } from "@/components/pages/about/about-hero-team-carousel";
import { ServicesHeroContentReveal } from "@/components/pages/services/services-hero-content-reveal";
import { LinkTo } from "@/components/shared/link-to";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { aboutPageData } from "@/data/about/page";

export function AboutHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const { hero } = aboutPageData;
  const { breadcrumb, headline, description, cta, carousel, assets } = hero;

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full overflow-hidden bg-[#f5f5f5]"
      style={{
        minHeight: 938,
        backgroundImage:
          "linear-gradient(180deg, rgba(244, 244, 245, 0.35) 42.69%, rgba(155, 203, 255, 0.35) 100%)",
      }}
    >
      <div className="pointer-events-none absolute top-[-736px] left-1/2 h-[1025px] w-[2500px] max-w-none -translate-x-1/2 opacity-70">
        <Image
          src={assets.skyEllipses}
          alt=""
          width={2500}
          height={1025}
          className="h-full w-full max-w-none -scale-y-100 object-cover"
          priority
        />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[min(945px,100%)] max-w-[1920px]">
        <Image
          src={assets.heroBackground}
          alt=""
          fill
          className="object-cover object-top"
          sizes="100vw"
          priority
        />
      </div>

      <div className="pointer-events-none absolute top-[757px] right-[-81px] h-[197px] w-[722px] mix-blend-screen opacity-60 max-lg:hidden">
        <Image
          src="/images/pages/about/hero/cloud.png"
          alt=""
          fill
          className="object-cover"
          sizes="722px"
        />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[280px] z-[1] h-[611px] bg-white blur-[100px]" />
      <div className="pointer-events-none absolute bottom-[280px] left-[calc(50%-846px)] z-[1] h-[611px] w-[746px] bg-white blur-[100px] max-lg:hidden" />
      <div className="pointer-events-none absolute bottom-[280px] left-[calc(50%+806px)] z-[1] h-[611px] w-[746px] bg-white blur-[100px] max-lg:hidden" />

      <ServicesHeroContentReveal
        active={inView}
        className="relative z-10 mx-auto flex w-full max-w-[812px] flex-col items-center gap-12 px-4 pt-[171px] pb-[420px]"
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
          className="pointer-events-auto"
        />
      </ServicesHeroContentReveal>

      <AboutHeroTeamCarousel
        wideSrc={carousel.wideSrc}
        narrowSrc={carousel.narrowSrc}
      />
    </section>
  );
}