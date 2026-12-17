import Image from "next/image";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { SplitCtaButton } from "@/components/shared/split-cta-button";
import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { WhyChooseAiAssistantCard } from "@/components/pages/homepage/why-ai-assistant-card";
import { WhyChooseLiveSupportCard } from "@/components/pages/homepage/why-live-support-card";
import { WhyChooseTechStackCard } from "@/components/pages/homepage/why-choose-tech-stack-card";
import { whyChooseUsData } from "@/data/home/why-choose-us";
import { cn } from "@/lib/utils";

type WhyChooseUsSectionProps = {
  className?: string;
};

export function WhyChooseUsSection({ className }: WhyChooseUsSectionProps) {
  const { header, headline, description, cta, assets } = whyChooseUsData;

  return (
    <SectionScrollProvider
      className={cn("relative w-full bg-[#f7f7f7] text-[#222e48]", className)}
      aria-labelledby="why-choose-us-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-12 overflow-x-clip py-[100px] lg:gap-16">
        <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
          <SectionMetaRow
            header={header}
            sectionLineSrc={assets.sectionLine}
            titleId="why-choose-us-title"
          />

          <div className="flex w-full min-w-0 flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-10">
            <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-headline text-black lg:whitespace-nowrap">
              {headline.lineOne}
              <br />
              <span>
                {headline.lineTwoPrefix}
                <HeadingScriptAccent>
                {headline.accent}
              </HeadingScriptAccent>
              </span>
            </h2>

            <div className="flex w-full max-w-[556px] flex-col gap-6">
              <p className="text-base leading-[1.35] font-normal text-[#222e48]">
                {description}
              </p>
              <SplitCtaButton href={cta.href} label={cta.label} />
            </div>
          </div>
        </div>

        {/* 26086:32293 — bento: 583 + 16 + 717 within 1320 */}
        <div className="flex w-full min-w-0 flex-col items-stretch gap-4 lg:flex-row lg:items-start">
          <div className="relative w-full min-w-0 shrink-0 overflow-hidden rounded-[24px] border border-[#e9f1ff] bg-white lg:h-[649px] lg:w-[583px] lg:max-w-[583px]">
            <WhyChooseLiveSupportCard className="size-full max-w-none" />
          </div>

          <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3 lg:h-[649px] lg:max-w-[717px] lg:justify-between">
            <div className="relative w-full shrink-0 overflow-hidden rounded-2xl">
              <Image
                src={assets.cardTeamGlobe}
                alt="Global team and delivery highlights"
                width={717}
                height={278}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 717px"
              />
            </div>

            <div className="flex flex-col gap-[13px] sm:flex-row sm:items-stretch">
              <WhyChooseTechStackCard className="min-h-0 min-w-0 flex-1 sm:max-w-[352px]" />
              <WhyChooseAiAssistantCard />
            </div>
          </div>
        </div>
      </div>
    </SectionScrollProvider>
  );
}