"use client";

import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { CareersJobCard } from "./careers-job-card";
import { CareersJobsCarousel } from "./careers-jobs-carousel";
import { CareersMegaphone } from "./careers-megaphone";
import { CareersSectionReveal } from "./careers-section-reveal";
import { SectionMetaRow } from "@/components/shared/section-scroll-meta";
import type { CareersPageData } from "@/types/careers/page";

type CareersOpeningsSectionProps = {
  data: CareersPageData["openings"];
};

function jobRows(jobs: CareersPageData["openings"]["jobs"]) {
  const rows: CareersPageData["openings"]["jobs"][] = [];
  for (let i = 0; i < jobs.length; i += 2) {
    rows.push(jobs.slice(i, i + 2));
  }
  return rows;
}

export function CareersOpeningsSection({ data }: CareersOpeningsSectionProps) {
  const { header, headline, description, megaphoneSrc, cta, jobs } = data;
  const rows = jobRows(jobs);

  return (
    <section
      className="careers-openings-section careers-section-pad relative w-full overflow-x-visible bg-[rgba(247,247,247,0.69)]"
      aria-labelledby="careers-openings-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-10 lg:gap-16">
        <CareersSectionReveal>
          <div className="flex w-full min-w-0 flex-col gap-6 sm:gap-[34px]">
            <SectionMetaRow
              header={header}
              titleId="careers-openings-title"
              staticMeta
              borderClassName="border-n50"
              indexClassName="text-n400"
              titleClassName="text-brand"
              tagClassName="text-n700 max-sm:max-w-[50%] max-sm:truncate max-sm:text-sm"
              className="max-sm:flex-wrap max-sm:gap-y-2"
            />
            <div className="flex flex-col items-start justify-between gap-5 sm:gap-6 lg:flex-row lg:items-start">
              <h2 className="min-w-0 shrink-0 text-[clamp(1.75rem,5.5vw,48px)] leading-[1.1] font-headline text-black lg:whitespace-nowrap">
                <span className="block">{headline.lineOne}</span>
                <HeadingScriptAccent className="block">
                  {headline.accent}
                </HeadingScriptAccent>
              </h2>
              <p className="w-full max-w-[556px] text-sm leading-[1.35] text-n700 sm:text-base">
                {description}
              </p>
            </div>
          </div>
        </CareersSectionReveal>

        <CareersMegaphone src={megaphoneSrc} />

        <CareersSectionReveal
          delay={0.08}
          className="flex w-full min-w-0 flex-col gap-4"
        >
          <CareersJobsCarousel jobs={jobs} cta={cta} />
          <div className="hidden w-full min-w-0 flex-col gap-4 lg:flex">
            {rows.map((pair, rowIndex) => (
              <div
                key={`job-row-${rowIndex}`}
                className="grid grid-cols-2 gap-4"
              >
                {pair.map((job) => (
                  <CareersJobCard key={job.id} job={job} cta={cta} />
                ))}
              </div>
            ))}
          </div>
        </CareersSectionReveal>
      </div>
    </section>
  );
}