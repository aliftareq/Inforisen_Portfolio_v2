import Image from "next/image";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { FaqAccordion } from "@/components/pages/homepage/faq-accordion";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { faqData } from "@/data/home/faq";
import { cn } from "@/lib/utils";

type FaqSectionProps = {
  className?: string;
  /** Careers (and similar): no block padding / tighter gap below lg */
  compactOnMobile?: boolean;
};

export function FaqSection({ className, compactOnMobile }: FaqSectionProps) {
  const { header, headline, description, cta, items, assets } = faqData;

  return (
    <SectionScrollProvider
      className={cn("relative w-full bg-white text-[#222e48]", className)}
      aria-labelledby="faq-title"
    >
      <div
        className={cn(
          "info_container flex w-full min-w-0 flex-col overflow-x-clip py-[100px] gap-12 lg:gap-16",
          compactOnMobile && "max-lg:gap-8 max-lg:py-0",
        )}
      >
        <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
          <SectionMetaRow
            header={header}
            titleId="faq-title"
          />

          <div className="flex w-full min-w-0 flex-col items-start justify-between gap-8 lg:flex-row lg:gap-10">
            <h2 className="font-sans text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-headline text-black lg:whitespace-nowrap">
              {headline.lineOne}
              <br />
              <HeadingScriptAccent>
                {headline.accent}
              </HeadingScriptAccent>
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

                <SplitCtaButton
                  href={cta.href}
                  label={cta.buttonLabel}
                  variant="white"
                />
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
    </SectionScrollProvider>
  );
}