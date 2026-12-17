import Image from "next/image";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { CareersJobCard } from "./careers-job-card";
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
  const { header, headline, description, megaphoneSrc, sectionLine, cta, jobs } =
    data;
  const rows = jobRows(jobs);

  return (
    <section
      className="careers-section-pad relative w-full bg-[rgba(247,247,247,0.69)]"
      aria-labelledby="careers-openings-title"
    >
      <div
        className="pointer-events-none absolute top-[176px] right-[71px] z-10 hidden h-[308px] w-[276px] overflow-hidden lg:block"
        aria-hidden
      >
        <Image
          src={megaphoneSrc}
          alt=""
          width={276}
          height={308}
          className="size-full object-contain"
          sizes="276px"
        />
      </div>

      <div className="info_container flex w-full min-w-0 flex-col gap-10 lg:gap-16">
        <div className="flex w-full min-w-0 flex-col gap-6 sm:gap-[34px]">
          <SectionMetaRow
            header={header}
            sectionLineSrc={sectionLine}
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

        <div className="flex justify-center lg:hidden" aria-hidden>
          <Image
            src={megaphoneSrc}
            alt=""
            width={276}
            height={308}
            className="h-[min(180px,40vw)] w-auto object-contain"
            sizes="40vw"
          />
        </div>

        <div className="flex w-full min-w-0 flex-col gap-4">
          {rows.map((pair, rowIndex) => (
            <div
              key={`job-row-${rowIndex}`}
              className="grid grid-cols-1 gap-4 lg:grid-cols-2"
            >
              {pair.map((job) => (
                <CareersJobCard key={job.id} job={job} cta={cta} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}