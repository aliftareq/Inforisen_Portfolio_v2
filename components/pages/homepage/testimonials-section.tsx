"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";

import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { testimonialsData } from "@/data/home/testimonials";
import { cn } from "@/lib/utils";

import {
  TestimonialsCarousel,
  TestimonialsNavButtons,
} from "@/components/pages/homepage/testimonials-carousel";

const CARD_SCROLL_OFFSET = 801;

type TestimonialsSectionProps = {
  className?: string;
};

export function TestimonialsSection({ className }: TestimonialsSectionProps) {
  const { header, headline, items, assets } = testimonialsData;
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * CARD_SCROLL_OFFSET,
      behavior: "smooth",
    });
  }, []);

  return (
    <SectionScrollProvider
      className={cn("relative w-full bg-[#f7f7f7] text-[#222e48]", className)}
      aria-labelledby="testimonials-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col overflow-x-clip pt-[100px] pb-12 lg:pb-16">
        <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
          <SectionMetaRow
            header={header}
            sectionLineSrc={assets.sectionLine}
            titleId="testimonials-title"
          />

          <div className="flex w-full min-w-0 flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:gap-10">
            <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-[510] text-black">
              {headline.lineOne}
              <br />
              <span>
                {headline.lineTwoPrefix}
                <span className="font-script text-brand not-italic">
                  {headline.accent}
                </span>
              </span>
            </h2>

            <TestimonialsNavButtons
              assets={assets}
              onPrev={() => scrollByCard(-1)}
              onNext={() => scrollByCard(1)}
            />
          </div>
        </div>
      </div>

      {/* Full-bleed carousel — outside info_container */}
      <div className="w-full min-w-0 pb-[100px]">
        <TestimonialsCarousel
          ref={trackRef}
          items={items}
          assets={assets}
        />
      </div>
    </SectionScrollProvider>
  );
}