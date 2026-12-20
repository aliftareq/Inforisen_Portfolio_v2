"use client";

import { useCallback, useRef } from "react";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import {
  BenefitCard,
  CareersBenefitsCarousel,
  CareersBenefitsCarouselNav,
} from "./careers-benefits-carousel";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { CareersSectionReveal } from "./careers-section-reveal";
import type { CareersPageData } from "@/types/careers/page";

type CareersBenefitsSectionProps = {
  data: CareersPageData["benefits"];
};

export function CareersBenefitsSection({ data }: CareersBenefitsSectionProps) {
  const { header, headline, cta, items } = data;
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelector<HTMLElement>("[data-benefit-slide]");
    const gap = 16;
    const step = slide ? slide.offsetWidth + gap : track.clientWidth;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  return (
    <section className="w-full bg-white px-3 py-6 sm:px-4 sm:py-8 lg:px-[15px] lg:py-0">
      <SectionScrollProvider
        className="w-full rounded-[20px] bg-black py-12 text-white sm:rounded-[28px] sm:py-16 lg:rounded-[34px] lg:py-[100px]"
        aria-labelledby="careers-benefits-title"
        bottomNavSurface="dark"
      >
        <div className="info_container careers-section-gap flex flex-col">
          <CareersSectionReveal>
            <div className="flex flex-col gap-6 sm:gap-[34px]">
              <SectionMetaRow
                header={header}
                titleId="careers-benefits-title"
                borderClassName="border-n400"
                indexClassName="text-white"
                titleClassName="text-brand"
                tagClassName="text-white max-sm:max-w-[50%] max-sm:truncate max-sm:text-sm"
                className="max-sm:flex-wrap max-sm:gap-y-2"
              />
              <div className="careers-benefits-headline-row flex w-full min-w-0 flex-col items-start gap-6 sm:gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
                <h2 className="min-w-0 w-full max-w-[700px] text-[clamp(1.75rem,4.5vw,48px)] leading-[1.1] font-headline">
                  <span className="block text-white">{headline.lineOne}</span>
                  <HeadingScriptAccent className="mt-0 block">
                    {headline.accent}
                  </HeadingScriptAccent>
                </h2>
                <SplitCtaButton
                  href={cta.href}
                  label={cta.label}
                  variant={cta.variant}
                  className="careers-benefits-cta max-w-full shrink-0 sm:max-w-none lg:mt-1"
                />
              </div>
            </div>
          </CareersSectionReveal>

          <CareersSectionReveal delay={0.1}>
            <div className="flex flex-col gap-4 lg:hidden">
              <CareersBenefitsCarousel ref={trackRef} items={items} />
              <div className="flex w-full justify-center">
                <CareersBenefitsCarouselNav
                  onPrev={() => scrollByCard(-1)}
                  onNext={() => scrollByCard(1)}
                />
              </div>
            </div>

            <div className="hidden gap-x-4 gap-y-5 lg:grid lg:grid-cols-3">
              {items.map((benefit) => (
                <BenefitCard
                  key={benefit.id}
                  benefit={benefit}
                  className="h-[280px] min-h-[280px] w-full rounded-3xl p-6"
                />
              ))}
            </div>
          </CareersSectionReveal>
        </div>
      </SectionScrollProvider>
    </section>
  );
}