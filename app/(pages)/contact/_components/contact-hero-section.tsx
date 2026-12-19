"use client";

import Image from "next/image";
import { useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { ServicesHeroContentReveal } from "@/components/pages/services/services-hero-content-reveal";
import { LinkTo } from "@/components/shared/link-to";
import { RoamingRobot } from "@/components/shared/roaming-robot";
import { contactPageData } from "@/data/contact/page";
import { cn } from "@/lib/utils";
import { ContactHeroBackground } from "./contact-hero-background";
import { ContactInquiryForm } from "./contact-inquiry-form";

const contactRobot = (
  <span className="block w-[clamp(5.5rem,22vw,148px)]">
    <Image
      src={contactPageData.hero.assets.mascot}
      alt=""
      width={148}
      height={148}
      className="h-auto w-full max-w-none"
      priority
    />
  </span>
);

export function ContactHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.08 });
  const reduceMotion = useReducedMotion() ?? false;
  const { hero, form } = contactPageData;
  const { breadcrumb, headline, card, assets } = hero;

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full bg-[#f5f5f5] pb-12 max-md:overflow-x-clip md:overflow-visible sm:pb-16 lg:pb-20"
    >
      <div className="absolute inset-0 z-0 min-h-[520px] lg:min-h-[920px]" aria-hidden>
        <ContactHeroBackground
          assets={{
            skyEllipses: assets.skyEllipses,
            heroBackground: assets.heroBackground,
          }}
        />
      </div>

      {/* Mobile + reduced-motion desktop: static mascot (roaming hidden below md). */}
      <div
        className={cn(
          "contact-hero-mascot pointer-events-none absolute z-[5] left-[clamp(0.75rem,7vw,248px)] top-[clamp(13.5rem,38vw,370px)] w-[clamp(5.5rem,22vw,148px)] md:hidden",
          reduceMotion && "md:block",
        )}
        aria-hidden
      >
        <Image
          src={assets.mascot}
          alt=""
          width={148}
          height={148}
          className="h-auto w-full max-w-none"
          priority
        />
      </div>

      <ServicesHeroContentReveal
        active={inView}
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1320px] flex-col items-center px-3 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] sm:px-4 lg:px-[15px] lg:pt-[160px]"
      >
        <div className="relative flex w-full flex-col items-center gap-8 overflow-visible sm:gap-10 lg:gap-[60px] md:px-6 md:py-10">
          <RoamingRobot
            padding={32}
            initialPosition={{ x: 32, y: 24 }}
          >
            {contactRobot}
          </RoamingRobot>

          <div className="flex w-full max-w-[850px] flex-col items-center gap-4 sm:gap-5">
            <div className="pointer-events-auto rounded-lg bg-white px-4 py-2">
              <div className="flex flex-wrap items-center gap-1 text-base font-headline leading-[1.35]">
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
            <h1 className="text-center text-[clamp(1.75rem,5vw,48px)] font-semibold leading-[1.3] text-black">
              {headline.prefix}{" "}
              <HeadingScriptAccent>{headline.accent}</HeadingScriptAccent>
            </h1>
          </div>

          <div className="pointer-events-auto w-full rounded-3xl border border-[#ebecef] bg-white p-5 shadow-[0px_2px_4px_rgba(152,152,152,0.16)] sm:p-8 lg:rounded-[24px] lg:p-12">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:justify-between lg:gap-12">
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-10 lg:max-w-[554px]">
                <div className="flex flex-col gap-8 lg:gap-12">
                  <h2 className="max-w-[391px] font-sans text-[clamp(1.75rem,4vw,38px)] font-headline leading-[1.3] text-[#222e48]">
                    {card.title.plain}{" "}
                    <span className="heading-script-accent">
                      {card.title.accent}
                    </span>
                  </h2>
                  <ul className="flex flex-col gap-4">
                    {card.highlights.map((item) => (
                      <li key={item.id} className="flex items-center gap-4">
                        <span className="flex size-6 shrink-0 items-center justify-center">
                          <Image
                            src={assets.highlightIcon}
                            alt=""
                            width={16}
                            height={13}
                          />
                        </span>
                        <span className="text-base font-headline capitalize leading-[1.35] text-[#343e56]">
                          {item.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch">
                  <div className="relative h-[205px] w-full max-w-[216px] shrink-0 overflow-hidden rounded-[15px] bg-[#e2f0ff]">
                    <div className="absolute top-[13px] left-[41px] h-[194px] w-[134px] overflow-hidden">
                      <Image
                        src={assets.contactPhoto}
                        alt=""
                        width={134}
                        height={194}
                        className="absolute -top-[2.64%] -left-[12.45%] h-[102.64%] w-[119.36%] max-w-none object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex min-h-[205px] flex-1 flex-col justify-between rounded-2xl bg-[#f5f6f7] px-6 py-[22px] text-[#222e48]">
                    <div className="flex flex-col gap-1.5">
                      <p className="text-xl font-medium leading-[1.5] text-black">
                        {card.person.name}
                      </p>
                      <p className="text-base font-headline leading-[1.35] text-[#4f586d]">
                        {card.person.role}
                      </p>
                    </div>
                    <div className="flex flex-col gap-4">
                      <div className="relative h-px w-full">
                        <Image
                          src={assets.cardDivider}
                          alt=""
                          width={274}
                          height={1}
                          className="block h-px w-full max-w-none"
                        />
                      </div>
                      <LinkTo
                        href={card.person.phoneHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Image
                          src={assets.whatsappIcon}
                          alt=""
                          width={28}
                          height={28}
                          className="size-7 shrink-0"
                        />
                        <span className="text-lg font-headline leading-[1.3] text-black">
                          {card.person.phone}
                        </span>
                      </LinkTo>
                    </div>
                  </div>
                </div>
              </div>

              <ContactInquiryForm
                form={form}
                selectArrowSrc={assets.selectArrow}
                className="w-full lg:max-w-[621px] lg:shrink-0"
              />
            </div>
          </div>
        </div>
      </ServicesHeroContentReveal>
    </section>
  );
}