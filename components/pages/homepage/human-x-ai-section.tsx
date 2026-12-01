import Image from "next/image";

import { humanXAiData } from "@/data/home/human-x-ai";
import { cn } from "@/lib/utils";

type HumanXAiSectionProps = {
  className?: string;
};

export function HumanXAiSection({ className }: HumanXAiSectionProps) {
  const { header, headline, description, assets } = humanXAiData;

  return (
    <section
      className={cn("relative w-full bg-white text-[#222e48]", className)}
      aria-labelledby="human-x-ai-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-12 overflow-x-clip py-[100px] lg:gap-16">
        {/* 26086:31070 — header + intro */}
        <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
          <div className="flex w-full min-w-0 flex-wrap items-end justify-between gap-4 border-b border-dashed border-[#c1c4cc] pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-[41px] w-0 items-center justify-center">
                <span className="relative block h-0 w-[41px] rotate-90">
                  <Image
                    src={assets.sectionLine}
                    alt=""
                    width={41}
                    height={2}
                    className="block size-full max-w-none"
                  />
                </span>
              </span>
              <div className="flex flex-col items-start gap-1">
                <span className="text-sm leading-[1.35] font-[510] text-[#4f586d]">
                  {header.index}
                </span>
                <span
                  id="human-x-ai-title"
                  className="text-base leading-[1.35] font-[510] text-brand"
                >
                  {header.title}
                </span>
              </div>
            </div>
          </div>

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
    </section>
  );
}