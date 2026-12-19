"use client";

import { CareersJobCard } from "./careers-job-card";
import type { CareersPageData } from "@/types/careers/page";
import type { SplitCtaVariant } from "@/lib/split-cta-presets";
import { cn } from "@/lib/utils";

type CareersJobsCarouselProps = {
  jobs: CareersPageData["openings"]["jobs"];
  cta: { label: string; variant: SplitCtaVariant };
  className?: string;
};

/**
 * Mobile/tablet: horizontal slide — 1 full card + ~20% peek of next (no overflow:hidden on track).
 */
export function CareersJobsCarousel({
  jobs,
  cta,
  className,
}: CareersJobsCarouselProps) {
  return (
    <div className={cn("w-full min-w-0 lg:hidden", className)}>
      <div
        className="careers-jobs-carousel__track flex w-full gap-4 overflow-x-auto scroll-smooth pb-1 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="region"
        aria-label="Open job positions"
      >
        {jobs.map((job) => (
          <CareersJobCard
            key={job.id}
            job={job}
            cta={cta}
            className="careers-jobs-carousel__slide w-[calc((100%-1rem)/1.2)] max-w-[calc((100%-1rem)/1.2)] shrink-0 snap-start sm:w-[calc((100%-1rem)/1.2)]"
          />
        ))}
      </div>
    </div>
  );
}