"use client";

import Image from "next/image";
import { useInView } from "motion/react";
import { useRef } from "react";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { ServicesHeroContentReveal } from "@/components/pages/services/services-hero-content-reveal";
import { LinkTo } from "@/components/shared/link-to";
import { RoamingRobot } from "@/components/shared/roaming-robot";
import { contactPageData } from "@/data/contact/page";
import { ContactHeroBackground } from "./contact-hero-background";
import { ContactInquiryForm } from "./contact-inquiry-form";

export function ContactHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.08 });
  const { hero, form } = contactPageData;
  const { breadcrumb, headline, card, assets } = hero;

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full overflow-x-clip bg-[#f5f5f5] pb-12 sm:pb-16 lg:pb-20"
    >
      <div className="absolute inset-0 z-0 min-h-[520px] lg:min-h-[920px]" aria-hidden>
        <ContactHeroBackground
          assets={{
            skyEllipses: assets.skyEllipses,
            heroBackground: assets.heroBackground,
          }}
        />
      </div>

      <ServicesHeroContentReveal
        active={inView}
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1320px] flex-col items-center gap-8 px-3 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] sm:gap-10 sm:px-4 lg:gap-[60px] lg:px-[15px] lg:pt-[160px]"
      >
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
            <span className="block">{headline.prefix}</span>
            <HeadingScriptAccent className="block">
              {headline.accent}
            </HeadingScriptAccent>
          </h1>
        </div>

        <div
          ref={cardRef}
          className="pointer-events-auto w-full rounded-3xl border border-[#ebecef] bg-white p-5 shadow-[0px_2px_4px_rgba(152,152,152,0.16)] sm:p-8 lg:rounded-[24px] lg:p-12"
        >
          <div className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:justify-between lg:gap-12">
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-10 lg:max-w-[554px]">
              <div className="flex flex-col gap-8 lg:gap-12">
                <h2 className="section-headline-size-sm max-w-[391px] font-sans font-headline leading-[1.3] text-[#222e48]">
                  {card.title.plain}{" "}
                  <span className="heading-script-accent">{card.title.accent}</span>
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

              <div className="-mx-1 flex flex-row items-stretch gap-2 sm:mx-0 sm:gap-3">
                <div className="relative min-h-[152px] w-[40%] shrink-0 overflow-hidden rounded-[15px] bg-[#e2f0ff] sm:min-h-[205px]">
                  <Image
                    src={assets.contactPhoto}
                    alt=""
                    fill
                    className="object-cover object-[50%_22%] sm:object-[50%_20%]"
                    sizes="(max-width: 1024px) 40vw, 220px"
                  />
                </div>
                <div className="flex min-h-[152px] min-w-0 flex-1 flex-col justify-between rounded-2xl bg-[#f5f6f7] px-2.5 py-4 text-[#222e48] sm:min-h-[205px] sm:px-4 sm:py-[22px]">
                  <div className="flex flex-col gap-1.5">
                    <p className="text-lg font-medium leading-[1.4] text-black sm:text-xl sm:leading-[1.5]">
                      {card.person.name}
                    </p>
                    <p className="text-sm font-headline leading-[1.35] text-[#4f586d] sm:text-base">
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
                      className="flex min-w-0 items-center gap-1"
                    >
                      <Image
                        src={assets.whatsappIcon}
                        alt=""
                        width={28}
                        height={28}
                        className="size-7 shrink-0"
                      />
                      <span className="whitespace-nowrap text-sm font-headline leading-[1.3] text-black sm:text-base">
                        {card.person.phone}
                      </span>
                    </LinkTo>
                  </div>
                </div>
              </div>
            </div>

            <ContactInquiryForm
              form={form}
              className="w-full lg:max-w-[621px] lg:shrink-0"
            />
          </div>
        </div>
      </ServicesHeroContentReveal>

      <RoamingRobot sectionRef={sectionRef} cardRef={cardRef} />
    </section>
  );
}