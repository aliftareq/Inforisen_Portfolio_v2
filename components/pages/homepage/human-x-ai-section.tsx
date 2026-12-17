import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";
import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { HumanXAiExploreCard } from "@/components/pages/homepage/human-x-ai-explore-card";
import { HumanXAiTimeline } from "@/components/pages/homepage/human-x-ai-timeline";
import { HumanXAiToolsStrip } from "@/components/pages/homepage/human-x-ai-tools-strip";
import { humanXAiData } from "@/data/home/human-x-ai";
import { cn } from "@/lib/utils";

import "@/styles/human-x-ai-section.css";

type HumanXAiSectionProps = {
  className?: string;
};

export function HumanXAiSection({ className }: HumanXAiSectionProps) {
  const { header, headline, description } = humanXAiData;

  return (
    <SectionScrollProvider
      className={cn("relative w-full bg-white text-[#222e48]", className)}
      aria-labelledby="human-x-ai-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-12 overflow-x-clip py-[100px] lg:gap-16">
        <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
          <SectionMetaRow
            header={header}
            sectionLineSrc={humanXAiData.assets.sectionLine}
            titleId="human-x-ai-title"
          />

          <div className="flex w-full min-w-0 flex-col items-start justify-between gap-8 lg:flex-row lg:gap-10">
            <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.15] font-headline text-black">
              {headline.lineOne}
              <br />
              <HeadingScriptAccent>
                {headline.accentLineOne} {headline.accentLineTwo}
              </HeadingScriptAccent>
            </h2>
            <p className="max-w-[470px] text-base leading-[1.35] font-normal text-[#222e48]">
              {description}
            </p>
          </div>
        </div>

        <div className="flex w-full min-w-0 flex-col items-center gap-[34px]">
          <div className="flex w-full max-w-[914px] flex-col items-center gap-7">
            <HumanXAiToolsStrip />
            <HumanXAiExploreCard />
          </div>

          <HumanXAiTimeline />
        </div>
      </div>
    </SectionScrollProvider>
  );
}