import Image from "next/image";

import { FaqAccordion } from "@/components/pages/homepage/faq-accordion";
import { LinkTo } from "@/components/shared/link-to";
import { faqData } from "@/data/home/faq";
import { cn } from "@/lib/utils";

type FaqSectionProps = {
  className?: string;
};

export function FaqSection({ className }: FaqSectionProps) {
  const { header, headline, description, cta, items, assets } = faqData;

  return (
    <section
      className={cn("relative w-full bg-white text-[#222e48]", className)}
      aria-labelledby="faq-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-12 overflow-x-clip py-[100px] lg:gap-16">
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
                  id="faq-title"
                  className="text-base leading-[1.35] font-[510] text-brand"
                >
                  {header.title}
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-full min-w-0 flex-col items-start justify-between gap-8 lg:flex-row lg:gap-10">
            <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-[510] text-black lg:whitespace-nowrap">
              {headline.lineOne}
              <br />
              <span className="font-script text-brand not-italic">
                {headline.accent}
              </span>
            </h2>
            <p className="w-full max-w-[556px] text-base leading-[1.35] font-normal">
              {description}
            </p>
          </div>
        </div>

        <div className="flex w-full min-w-0 flex-col items-start justify-between gap-8 lg:flex-row lg:gap-10">
          <div className="relative h-[265px] w-full max-w-[422px] shrink-0 overflow-hidden rounded-[20px] bg-[rgba(20,134,255,0.9)]">
            <div className="pointer-events-none absolute -left-[34px] top-[196px] h-[157px] w-[495px]">
              <div className="absolute inset-[-127.39%_-40.4%]">
                <Image
                  src={assets.ctaDeco}
                  alt=""
                  width={495}
                  height={157}
                  className="block size-full max-w-none"
                />
              </div>
            </div>

            <div className="relative z-10 flex h-full flex-col justify-between p-7">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="relative size-[10px] shrink-0">
                    <span className="absolute inset-[-33.33%]">
                      <Image
                        src={assets.statusDot}
                        alt=""
                        width={10}
                        height={10}
                        className="block size-full max-w-none"
                      />
                    </span>
                  </span>
                  <p className="text-base leading-[1.35] font-normal text-[#f5f6f7]">
                    {cta.statusLabel}
                  </p>
                </div>
                <p className="text-lg leading-[1.5] font-medium text-white">
                  {cta.title}
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-2">
                  <Image
                    src={assets.teamAvatars}
                    alt=""
                    width={136}
                    height={40}
                    className="h-10 w-[136px] object-cover object-left"
                  />
                  <p className="text-lg leading-[1.5] font-medium text-white">
                    {cta.teamLabel}
                  </p>
                </div>

                <LinkTo
                  href={cta.href}
                  className="relative inline-flex h-[52px] items-stretch leading-none"
                >
                  {/* 26238:6343 — arrow cap */}
                  <span className="relative z-10 h-[52px] w-[102.843px] shrink-0">
                    <span className="absolute inset-[-11.54%_0_-34.62%_-11.67%]">
                      <Image
                        src={assets.ctaArrow}
                        alt=""
                        width={115}
                        height={76}
                        className="block size-full max-w-none"
                      />
                    </span>
                  </span>
                  {/* 26238:6347 — label pill overlaps arrow */}
                  <span className="relative -ml-[21.17px] h-[52px] w-[284.331px] shrink-0">
                    <span className="pointer-events-none absolute top-0 left-[-27.67px] h-[52px] w-[312px]">
                      <span className="absolute inset-[-11.54%_-3.85%_-34.62%_-3.02%]">
                        <Image
                          src={assets.ctaButtonBg}
                          alt=""
                          width={333}
                          height={76}
                          className="block size-full max-w-none"
                        />
                      </span>
                    </span>
                    <span className="absolute top-1/2 left-[calc(50%-81.84px)] -translate-y-1/2 whitespace-nowrap text-base leading-[1.5] font-[510] text-black">
                      {cta.buttonLabel}
                    </span>
                  </span>
                </LinkTo>
              </div>
            </div>
          </div>

          <FaqAccordion
            items={items}
            chevronSrc={assets.accordionChevron}
            defaultOpenId="services"
            className="w-full min-w-0 lg:max-w-[859px] lg:flex-1"
          />
        </div>
      </div>
    </section>
  );
}