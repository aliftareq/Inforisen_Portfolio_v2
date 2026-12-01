import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import { whyChooseUsData } from "@/data/home/why-choose-us";
import { cn } from "@/lib/utils";

type WhyChooseUsSectionProps = {
  className?: string;
};

export function WhyChooseUsSection({ className }: WhyChooseUsSectionProps) {
  const { header, headline, description, cta, assets } = whyChooseUsData;

  return (
    <section
      className={cn("relative w-full bg-[#f7f7f7] text-[#222e48]", className)}
      aria-labelledby="why-choose-us-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-12 overflow-x-clip py-[100px] lg:gap-16">
        {/* 26086:32274 — header + intro */}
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
                  id="why-choose-us-title"
                  className="text-base leading-[1.35] font-[510] text-brand"
                >
                  {header.title}
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-full min-w-0 flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-10">
            <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-[510] text-black lg:whitespace-nowrap">
              {headline.lineOne}
              <br />
              <span>
                {headline.lineTwoPrefix}
                <span className="font-script text-brand not-italic">
                  {headline.accent}
                </span>
              </span>
            </h2>

            <div className="flex w-full max-w-[556px] flex-col gap-6">
              <p className="text-base leading-[1.35] font-normal text-[#222e48]">
                {description}
              </p>
              <LinkTo
                href={cta.href}
                className="relative inline-grid h-[52px] grid-cols-[max-content_max-content] place-items-start leading-none"
              >
                <span className="relative col-1 row-1 h-[52px] w-[64.628px]">
                  <span className="absolute inset-[-11.54%_-19.68%_-34.62%_-18.57%]">
                    <Image
                      src={assets.ctaArrow}
                      alt=""
                      width={65}
                      height={52}
                      className="block size-full max-w-none"
                    />
                  </span>
                </span>
                <span className="relative col-1 row-1 ml-[51.32px] h-[52px] w-[178.678px]">
                  <span className="absolute top-0 left-[2.68px] flex h-[52px] w-[176px] items-center justify-center">
                    <span className="pointer-events-none absolute inset-[-11.54%_-6.82%_-34.62%_-5.36%]">
                      <Image
                        src={assets.ctaButtonBg}
                        alt=""
                        width={176}
                        height={52}
                        className="block size-full max-w-none"
                      />
                    </span>
                    <span className="relative z-10 whitespace-nowrap text-base leading-[1.5] font-medium text-white">
                      {cta.label}
                    </span>
                  </span>
                </span>
              </LinkTo>
            </div>
          </div>
        </div>

        {/* 26086:32293 — bento: 583 + 16 + 717 within 1320 */}
        <div className="flex w-full min-w-0 flex-col items-stretch gap-4 lg:flex-row lg:items-start">
          <div className="relative w-full min-w-0 shrink-0 overflow-hidden rounded-[24px] border border-[#e9f1ff] bg-white lg:h-[649px] lg:w-[583px] lg:max-w-[583px]">
            <Image
              src={assets.cardLiveSupport}
              alt="Live support chat on mobile"
              width={583}
              height={649}
              className="h-full w-full object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 583px"
            />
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
              <div className="relative min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl bg-white sm:max-w-[352px]">
                <Image
                  src={assets.cardTechStack}
                  alt="Technology stack visualization"
                  width={352}
                  height={354}
                  className="h-full w-full object-cover object-center"
                  sizes="(max-width: 640px) 100vw, 352px"
                />
              </div>
              <div className="relative min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl bg-white sm:max-w-[352px]">
                <Image
                  src={assets.cardAiAssistant}
                  alt="AI assistant product highlights"
                  width={352}
                  height={354}
                  className="h-full w-full object-cover object-center"
                  sizes="(max-width: 640px) 100vw, 352px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}