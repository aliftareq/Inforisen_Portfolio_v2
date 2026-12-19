import { SplitCtaButton } from "@/components/shared/split-cta-button";
import type { CareersJob } from "@/types/careers/page";
import type { SplitCtaVariant } from "@/lib/split-cta-presets";
import { cn } from "@/lib/utils";

type CareersJobCardProps = {
  job: CareersJob;
  cta: { label: string; variant: SplitCtaVariant };
  className?: string;
};

export function CareersJobCard({ job, cta, className }: CareersJobCardProps) {
  if (job.comingSoon) {
    return (
      <article
        data-job-slide
        className={cn(
          "relative flex h-auto min-h-[200px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#d8ebff] px-6 py-[22px] shadow-[0px_2px_6px_rgba(154,154,154,0.12)] sm:h-[232px] sm:min-h-[232px]",
          className,
        )}
        style={{
          backgroundImage:
            "linear-gradient(179.1deg, rgba(215, 235, 255, 0.498) 2.11%, rgba(255, 255, 255, 0.6) 95.77%)",
        }}
      >
        <div className="flex w-full flex-col gap-5 opacity-40 blur-[2px]">
          <JobCopy job={job} />
          <hr className="border-[#d8ebff]" />
        </div>
        <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-lg font-medium leading-[1.5] text-black sm:text-xl">
          COMING SOON
        </p>
        <div
          className="pointer-events-none absolute inset-x-6 top-[150px] hidden h-[13px] bg-white/[0.13] backdrop-blur-[0.5px] sm:block"
          aria-hidden
        />
      </article>
    );
  }

  return (
    <article
      data-job-slide
      className={cn(
        "flex w-full min-w-0 flex-col items-start rounded-2xl border border-[#d8ebff] px-6 py-[22px] shadow-[0px_2px_6px_rgba(154,154,154,0.12)]",
        className,
      )}
      style={{
        backgroundImage:
          "linear-gradient(179.1deg, rgba(215, 235, 255, 0.498) 2.11%, rgba(255, 255, 255, 0.6) 95.77%)",
      }}
    >
      <div className="flex w-full flex-col gap-5">
        <JobCopy job={job} />
        <hr className="border-[#d8ebff]" />
        {job.href ? (
          <SplitCtaButton
            href={job.href}
            label={cta.label}
            variant={cta.variant}
          />
        ) : null}
      </div>
    </article>
  );
}

function JobCopy({ job }: { job: CareersJob }) {
  return (
    <div className="flex w-full flex-col gap-4">
      <p className="text-sm leading-[1.35] text-n400">{job.category}</p>
      <div className="flex flex-col gap-3.5">
        <h3 className="text-lg font-medium leading-[1.5] text-black sm:text-xl lg:text-[20px]">
          {job.title}
        </h3>
        <p className="text-sm leading-[1.35] text-n400">{job.meta}</p>
      </div>
    </div>
  );
}