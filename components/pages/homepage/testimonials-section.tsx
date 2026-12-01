"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";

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
    <section
      className={cn("relative w-full bg-[#f7f7f7] text-[#222e48]", className)}
      aria-labelledby="testimonials-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col overflow-x-clip pt-[100px] pb-12 lg:pb-16">
        <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
          <div className="flex w-full min-w-0 flex-wrap items-end justify-between gap-4 border-b border-dashed border-[#c1c4cc] pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-[41px] w-0 items-center justify-center">
                <span className="relative block h-0 w-[41px] rotate-90">
                  <Image
                    src={assets.sectionLine}
                    alt=""
                    width={41}
                    height={2}
                    className="block size-full max-w-none"
                  />
                </span>
              </span>
              <div className="flex flex-col items-start gap-1">
                <span className="text-sm leading-[1.35] font-[510] text-[#4f586d]">
                  {header.index}
                </span>
                <span
                  id="testimonials-title"
                  className="text-base leading-[1.35] font-[510] text-brand"
                >
                  {header.title}
                </span>
              </div>
            </div>
            <p className="text-base leading-[1.35] font-[510] text-black">
              {header.tag}
            </p>
          </div>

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
    </section>
  );
}