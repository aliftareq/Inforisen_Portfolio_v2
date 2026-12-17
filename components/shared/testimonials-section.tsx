"use client";

import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";
import { TestimonialsCarousel } from "@/components/shared/testimonials-carousel";
import { testimonialsData } from "@/data/home/testimonials";
import { cn } from "@/lib/utils";

type TestimonialsSectionProps = {
  className?: string;
};

export function TestimonialsSection({ className }: TestimonialsSectionProps) {
  const { header, headline, items, assets } = testimonialsData;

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

          <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-headline text-black">
            {headline.lineOne}
            <br />
            <span>
              {headline.lineTwoPrefix}
              <HeadingScriptAccent>{headline.accent}</HeadingScriptAccent>
            </span>
          </h2>
        </div>
      </div>

      <div className="w-full min-w-0 pb-[100px]">
        <TestimonialsCarousel items={items} assets={assets} />
      </div>
    </SectionScrollProvider>
  );
}