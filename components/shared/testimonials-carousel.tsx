"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { type RefObject } from "react";

import { SplitCtaArrowCapButton } from "@/components/shared/split-cta-arrow-cap-button";
import {
  scrollStepForTrack,
  useHorizontalCarouselAutoScroll,
} from "@/hooks/use-horizontal-carousel-auto-scroll";
import type { TestimonialItem, TestimonialsData } from "@/types/home/testimonials";
import { cn } from "@/lib/utils";

import "@/styles/testimonials-carousel.css";

type TestimonialsCarouselProps = {
  items: TestimonialItem[];
  assets: TestimonialsData["assets"];
  className?: string;
  scrollTrackRef: RefObject<HTMLDivElement | null>;
};

export function TestimonialCard({
  item,
  assets,
  className,
}: {
  item: TestimonialItem;
  assets: TestimonialsData["assets"];
  className?: string;
}) {
  return (
    <article
      className={cn(
        "testimonial-card relative flex shrink-0 snap-center flex-col gap-2 rounded-2xl bg-[#eee] p-2",
        "lg:flex-row lg:items-center",
        className,
      )}
    >
      <div className="relative aspect-[298/380] w-full shrink-0 overflow-hidden rounded-2xl lg:h-[380px] lg:w-[298px] lg:aspect-auto">
        <Image
          src={item.videoCoverSrc}
          alt=""
          width={298}
          height={380}
          className="size-full object-cover"
          sizes="(max-width: 1023px) 90vw, 298px"
        />
        <div className="pointer-events-none absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2 lg:size-[58px]">
          <div className="absolute inset-[0_-18.91%_-21.98%_0]">
            <Image
              src={assets.playButton}
              alt=""
              width={69}
              height={71}
              className="block size-full max-w-none"
            />
          </div>
        </div>
      </div>

      <div className="flex w-full min-w-0 flex-1 flex-col justify-between gap-6 rounded-2xl bg-white p-4 shadow-[0px_2px_1px_#e5e5e5] lg:h-[380px] lg:gap-0 lg:p-[18px]">
        <div className="flex flex-col gap-4 lg:gap-6">
          <div className="flex items-center gap-2">
            <Image
              src={item.avatarSrc}
              alt=""
              width={54}
              height={54}
              className="size-12 shrink-0 rounded-full object-cover lg:size-[54px]"
            />
            <div className="flex min-w-0 flex-col gap-1">
              <p className="text-base leading-[1.3] font-headline text-black lg:text-lg">
                {item.name}
              </p>
              <p className="text-xs leading-[1.35] font-headline text-[#343e56] lg:text-sm">
                {item.role}
              </p>
            </div>
          </div>
          <p className="text-sm leading-[1.35] font-normal text-black lg:max-w-[427px] lg:text-base">
            &ldquo;{item.quote}&rdquo;
          </p>
        </div>

        <div className="flex w-full items-center justify-between gap-3 lg:max-w-[427px] lg:gap-4">
          <div className="flex items-center justify-center rounded-lg bg-white px-2 py-1.5 lg:px-3 lg:py-2">
            <div className="flex items-center gap-0.5 lg:gap-1" aria-hidden>
              {Array.from({ length: item.rating }).map((_, index) => (
                <Image
                  key={index}
                  src={assets.star}
                  alt=""
                  width={20}
                  height={20}
                  className="size-4 shrink-0 lg:size-5"
                />
              ))}
            </div>
          </div>
          <p className="shrink-0 text-xs leading-[1.35] font-headline text-[#343e56] lg:text-base lg:whitespace-nowrap">
            {item.date}
          </p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsCarousel({
  items,
  assets,
  className,
  scrollTrackRef,
}: TestimonialsCarouselProps) {
  const reduceMotion = useReducedMotion();
  useHorizontalCarouselAutoScroll(scrollTrackRef, {
    enabled: !reduceMotion,
  });

  return (
    <div className={cn("w-full min-w-0", className)}>
      <div
        ref={scrollTrackRef}
        className={cn(
          "testimonials-carousel-track flex w-full min-w-0 gap-4 overflow-x-auto scroll-smooth pb-1",
          "snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "lg:px-[max(1rem,calc((100%-1320px)/2+1rem))]",
        )}
        role="region"
        aria-label="Client testimonials"
      >
        {items.map((item) => (
          <TestimonialCard key={item.id} item={item} assets={assets} />
        ))}
      </div>
    </div>
  );
}

export function TestimonialsNavButtons({
  assets,
  onPrev,
  onNext,
  className,
}: {
  assets: TestimonialsData["assets"];
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex shrink-0 items-center gap-2", className)}>
      <SplitCtaArrowCapButton
        direction="prev"
        navPrevSrc={assets.navPrev}
        navNextSrc={assets.navNext}
        onClick={onPrev}
        aria-label="Previous testimonial"
      />
      <SplitCtaArrowCapButton
        direction="next"
        navPrevSrc={assets.navPrev}
        navNextSrc={assets.navNext}
        onClick={onNext}
        aria-label="Next testimonial"
      />
    </div>
  );
}

export function scrollTestimonialsTrack(
  trackRef: RefObject<HTMLDivElement | null>,
  direction: -1 | 1,
) {
  const track = trackRef.current;
  if (!track) return;
  const step = scrollStepForTrack(track);
  const maxScroll = track.scrollWidth - track.clientWidth;
  if (maxScroll <= 0) return;

  const atStart = track.scrollLeft <= 4;
  const atEnd = track.scrollLeft >= maxScroll - 4;

  if (direction < 0 && atStart) {
    track.scrollTo({ left: maxScroll, behavior: "smooth" });
    return;
  }
  if (direction > 0 && atEnd) {
    track.scrollTo({ left: 0, behavior: "smooth" });
    return;
  }

  track.scrollBy({ left: direction * step, behavior: "smooth" });
}