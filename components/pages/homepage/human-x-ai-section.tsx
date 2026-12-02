import Image from "next/image";

import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { humanXAiData } from "@/data/home/human-x-ai";
import { cn } from "@/lib/utils";

type HumanXAiSectionProps = {
  className?: string;
};

export function HumanXAiSection({ className }: HumanXAiSectionProps) {
  const { header, headline, description, assets } = humanXAiData;

  return (
    <SectionScrollProvider
      className={cn("relative w-full bg-white text-[#222e48]", className)}
      aria-labelledby="human-x-ai-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-12 overflow-x-clip py-[100px] lg:gap-16">
        <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
          <SectionMetaRow
            header={header}
            sectionLineSrc={assets.sectionLine}
            titleId="human-x-ai-title"
          />

          <div className="flex w-full min-w-0 flex-col items-start justify-between gap-8 lg:flex-row lg:gap-10">
            <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.15] font-[510] text-black">
              {headline.lineOne}
              <br />
              <span className="font-script text-brand not-italic">
                {headline.accentLineOne} {headline.accentLineTwo}
              </span>
            </h2>
            <p className="max-w-[470px] text-base leading-[1.35] font-normal text-[#222e48]">
              {description}
            </p>
          </div>
        </div>

        {/* 26086:31081 — tools, step card, timeline */}
        <div className="flex w-full min-w-0 flex-col items-center gap-[34px]">
          <div className="flex w-full max-w-[1049px] flex-col items-center gap-7">
            <div className="relative w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <Image
                src={assets.toolsStrip}
                alt="Design and AI tools integrated with human expertise"
                width={1049}
                height={245}
                className="h-auto min-w-[720px] w-full max-w-[1049px]"
                sizes="(max-width: 1024px) 100vw, 1049px"
              />
            </div>

            <div className="relative w-full max-w-[542px] overflow-hidden rounded-[28px]">
              <Image
                src={assets.explorePlanCard}
                alt="Explore and plan — step one: strategy and tooling"
                width={542}
                height={298}
                className="h-auto w-full"
                sizes="(max-width: 640px) 100vw, 542px"
              />
            </div>
          </div>

          <div className="relative w-full">
            <Image
              src={assets.stepTimeline}
              alt=""
              width={1320}
              height={238}
              className="h-auto w-full"
              sizes="(max-width: 1280px) 100vw, 1320px"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </SectionScrollProvider>
  );
}