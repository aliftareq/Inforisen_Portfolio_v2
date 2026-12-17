"use client";

import { forwardRef } from "react";

import type { CareersBenefit } from "@/types/careers/page";
import { cn } from "@/lib/utils";

type CareersBenefitsCarouselProps = {
  items: CareersBenefit[];
  className?: string;
};

export function BenefitCard({
  benefit,
  className,
}: {
  benefit: CareersBenefit;
  className?: string;
}) {
  return (
    <article
      data-benefit-slide
      className={cn(
        "flex h-[min(280px,70vw)] min-h-[240px] w-[min(100%,calc(100vw-3.5rem))] shrink-0 snap-start flex-col justify-between rounded-2xl bg-[#dbebff] p-5 text-[#13203b] sm:rounded-3xl sm:p-6",
        className,
      )}
    >
      <p className="text-right text-xl font-headline leading-[1.25] text-n700 sm:text-2xl">
        {benefit.index}
      </p>
      <div className="flex flex-col gap-2 sm:gap-3">
        <h3 className="text-xl leading-[1.2] font-headline text-black sm:text-2xl">
          {benefit.title}
        </h3>
        <p className="text-sm leading-[1.35] sm:text-base">
          {benefit.description}
        </p>
      </div>
    </article>
  );
}

export const CareersBenefitsCarousel = forwardRef<
  HTMLDivElement,
  CareersBenefitsCarouselProps
>(function CareersBenefitsCarousel({ items, className }, ref) {
  return (
    <div className={cn("w-full min-w-0", className)}>
      <div
        ref={ref}
        className="-mx-1 flex w-full gap-4 overflow-x-auto scroll-smooth px-1 pb-1 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="region"
        aria-label="Employee benefits"
      >
        {items.map((benefit) => (
          <BenefitCard key={benefit.id} benefit={benefit} />
        ))}
      </div>
    </div>
  );
});

export function CareersBenefitsCarouselNav({
  onPrev,
  onNext,
  className,
}: {
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex shrink-0 items-center gap-2", className)}>
      <button
        type="button"
        onClick={onPrev}
        className="flex size-11 items-center justify-center rounded-full border border-n400 text-white transition-colors hover:bg-white/10"
        aria-label="Previous benefit"
      >
        <span aria-hidden className="text-lg leading-none">
          ‹
        </span>
      </button>
      <button
        type="button"
        onClick={onNext}
        className="flex size-11 items-center justify-center rounded-full border border-n400 bg-white/10 text-white transition-colors hover:bg-white/20"
        aria-label="Next benefit"
      >
        <span aria-hidden className="text-lg leading-none">
          ›
        </span>
      </button>
    </div>
  );
}