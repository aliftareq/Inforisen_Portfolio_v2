"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";

import { Marquee } from "@/components/ui/marquee";
import type { TestimonialItem, TestimonialsData } from "@/types/home/testimonials";
import { cn } from "@/lib/utils";

type TestimonialsCarouselProps = {
  items: TestimonialItem[];
  assets: TestimonialsData["assets"];
  className?: string;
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
        "relative flex w-[785px] max-w-[min(785px,calc(100vw-3rem))] shrink-0 items-center gap-2 rounded-2xl bg-[#eee] p-2",
        className,
      )}
    >
      <div className="relative h-[380px] w-[298px] shrink-0 overflow-hidden rounded-2xl">
        <Image
          src={item.videoCoverSrc}
          alt=""
          width={298}
          height={380}
          className="size-full object-cover"
          sizes="298px"
        />
        <div className="pointer-events-none absolute left-1/2 top-1/2 size-[58px] -translate-x-1/2 -translate-y-1/2">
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

      <div className="flex h-[380px] min-w-0 flex-1 flex-col justify-between rounded-2xl bg-white p-[18px] shadow-[0px_2px_1px_#e5e5e5]">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <Image
              src={item.avatarSrc}
              alt=""
              width={54}
              height={54}
              className="size-[54px] shrink-0 rounded-full object-cover"
            />
            <div className="flex min-w-0 flex-col gap-1">
              <p className="text-lg leading-[1.3] font-headline text-black">
                {item.name}
              </p>
              <p className="text-sm leading-[1.35] font-headline text-[#343e56]">
                {item.role}
              </p>
            </div>
          </div>
          <p className="max-w-[427px] text-base leading-[1.35] font-normal text-black">
            &ldquo;{item.quote}&rdquo;
          </p>
        </div>

        <div className="flex w-full max-w-[427px] items-center justify-between gap-4">
          <div className="flex items-center justify-center rounded-lg bg-white px-3 py-2">
            <div className="flex items-center gap-1" aria-hidden>
              {Array.from({ length: item.rating }).map((_, index) => (
                <Image
                  key={index}
                  src={assets.star}
                  alt=""
                  width={20}
                  height={20}
                  className="size-5 shrink-0"
                />
              ))}
            </div>
          </div>
          <p className="shrink-0 text-base leading-[1.35] font-headline whitespace-nowrap text-[#343e56]">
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
}: TestimonialsCarouselProps) {
  const reduceMotion = useReducedMotion();

  const cards = items.map((item) => (
    <TestimonialCard key={item.id} item={item} assets={assets} />
  ));

  if (reduceMotion) {
    return (
      <div className={cn("w-full min-w-0", className)}>
        <div
          className="flex w-full gap-4 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-label="Client testimonials"
        >
          {cards}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("w-full min-w-0", className)}>
      <Marquee
        pauseOnHover
        repeat={2}
        className="w-full p-0 [--duration:80s] [--gap:1rem]"
        role="region"
        aria-label="Client testimonials"
      >
        {cards}
      </Marquee>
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
      <button
        type="button"
        onClick={onPrev}
        className="relative h-[52px] w-[64.628px] shrink-0 cursor-pointer"
        aria-label="Previous testimonial"
      >
        <span className="pointer-events-none absolute inset-[-11.54%_-19.68%_-34.62%_-18.57%] -scale-y-100 rotate-180">
          <Image
            src={assets.navPrev}
            alt=""
            width={89}
            height={76}
            className="block size-full max-w-none"
          />
        </span>
      </button>
      <button
        type="button"
        onClick={onNext}
        className="relative h-[52px] w-[64.628px] shrink-0 cursor-pointer"
        aria-label="Next testimonial"
      >
        <span className="pointer-events-none absolute inset-[-11.54%_-19.68%_-34.62%_-18.57%]">
          <Image
            src={assets.navNext}
            alt=""
            width={89}
            height={76}
            className="block size-full max-w-none"
          />
        </span>
      </button>
    </div>
  );
}