"use client";

import { useCallback, useRef } from "react";

import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";
import {
  scrollTestimonialsTrack,
  TestimonialsCarousel,
  TestimonialsNavButtons,
} from "@/components/shared/testimonials-carousel";
import { testimonialsData } from "@/data/home/testimonials";
import { cn } from "@/lib/utils";

type TestimonialsSectionProps = {
  className?: string;
};

export function TestimonialsSection({ className }: TestimonialsSectionProps) {
  const { header, headline, items, assets } = testimonialsData;
  const scrollTrackRef = useRef<HTMLDivElement>(null);

  const goPrev = useCallback(() => {
    scrollTestimonialsTrack(scrollTrackRef, -1);
  }, []);

  const goNext = useCallback(() => {
    scrollTestimonialsTrack(scrollTrackRef, 1);
  }, []);

  return (
    <SectionScrollProvider
      className={cn("relative w-full bg-[#f7f7f7] text-[#222e48]", className)}
      aria-labelledby="testimonials-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col overflow-x-clip pt-12 pb-8 sm:pt-16 lg:pt-[100px] lg:pb-10">
        <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
          <SectionMetaRow header={header} titleId="testimonials-title" />

          <div className="flex w-full min-w-0 flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <h2 className="min-w-0 text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-headline text-black">
              {headline.lineOne}
              <br />
              <span>
                {headline.lineTwoPrefix}
                <HeadingScriptAccent>{headline.accent}</HeadingScriptAccent>
              </span>
            </h2>

            <TestimonialsNavButtons
              assets={assets}
              onPrev={goPrev}
              onNext={goNext}
              className="hidden shrink-0 lg:flex"
            />
          </div>
        </div>
      </div>

      <div className="w-full min-w-0 pb-12 lg:pb-[100px]">
        <TestimonialsCarousel
          items={items}
          assets={assets}
          scrollTrackRef={scrollTrackRef}
        />
        <TestimonialsNavButtons
          assets={assets}
          onPrev={goPrev}
          onNext={goNext}
          className="mx-auto mt-8 flex justify-center lg:hidden"
        />
      </div>
    </SectionScrollProvider>
  );
}