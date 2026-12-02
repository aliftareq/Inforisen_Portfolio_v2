import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { ServicesFeaturedPanel } from "@/components/pages/homepage/services-featured-panel";
import { servicesData } from "@/data/home/services";
import { SERVICES_SECTION_PIN_CLASS } from "@/lib/home/services-scroll";
import { cn } from "@/lib/utils";

type ServicesSectionProps = {
  className?: string;
};

export function ServicesSection({ className }: ServicesSectionProps) {
  const {
    header,
    headline,
    description,
    featuredServices,
    marquee,
    exploreCta,
    assets,
  } = servicesData;

  const marqueeItems = Array.from({ length: marquee.repeatCount }, (_, index) => (
    <span key={`marquee-${index}`} className="flex shrink-0 items-center gap-6">
      <span className="text-[clamp(3rem,8vw,100px)] leading-[1.1] font-[510] whitespace-nowrap text-[rgba(192,192,192,0.42)]">
        {marquee.phrase}
      </span>
      {index < marquee.repeatCount - 1 ? (
        <span className="relative size-[79px] shrink-0">
          <Image
            src={assets.ideaSparkle}
            alt=""
            width={79}
            height={79}
            className="block size-full max-w-none object-contain"
          />
        </span>
      ) : null}
    </span>
  ));

  return (
    <SectionScrollProvider
      pin
      pinHeightClass={SERVICES_SECTION_PIN_CLASS}
      pinStickyClassName="max-lg:static max-lg:min-h-0 lg:sticky lg:top-0 flex min-h-svh w-full flex-col justify-start bg-white text-[#222e48]"
      className={cn("relative w-full bg-white text-[#222e48]", className)}
      aria-labelledby="services-section-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col items-center gap-12 overflow-x-clip pt-10 pb-12 lg:pt-11">
        <div className="flex w-full min-w-0 flex-col gap-12 lg:gap-16">
          <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
            <SectionMetaRow
              header={header}
              sectionLineSrc={assets.sectionLine}
              titleId="services-section-title"
            />

            <div className="flex w-full min-w-0 flex-col items-start justify-between gap-8 lg:flex-row lg:gap-10">
              <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-[510] text-black lg:whitespace-nowrap">
                {headline.lineOne}
                <br />
                <span className="font-script text-brand not-italic">
                  {headline.accent}
                </span>
              </h2>
              <p className="max-w-[556px] text-base leading-[1.35] font-normal text-[#222e48]">
                {description}
              </p>
            </div>
          </div>

          <ServicesFeaturedPanel
            services={featuredServices}
            ctaArrowSrc={assets.featuredCtaArrow}
            ctaButtonBgSrc={assets.featuredCtaButtonBg}
          />
        </div>
      </div>

      {/* Full-bleed marquee — outside info_container */}
      <div
        className="flex w-full min-w-0 items-center gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-hidden
      >
        {marqueeItems}
        <span className="relative size-9 shrink-0">
          <Image
            src={assets.marqueeDot}
            alt=""
            width={36}
            height={36}
            className="block size-full max-w-none"
          />
        </span>
      </div>

      <div className="info_container flex w-full min-w-0 flex-col items-center overflow-x-clip pb-[100px] pt-12">
        <div className="flex w-full justify-center">
          <LinkTo
            href={exploreCta.href}
            className="relative inline-grid h-[52px] grid-cols-[max-content_max-content] place-items-start leading-none"
          >
            <span className="relative col-1 row-1 h-[52px] w-[64.628px]">
              <span className="absolute inset-[-11.54%_-19.68%_-34.62%_-18.57%]">
                <Image
                  src={assets.exploreCtaArrow}
                  alt=""
                  width={65}
                  height={52}
                  className="block size-full max-w-none"
                />
              </span>
            </span>
            <span className="relative col-1 row-1 ml-[51.32px] h-[52px] w-[178.678px]">
              <span className="absolute top-0 left-[3.18px] flex h-[52px] w-[181px] items-center justify-center">
                <span className="pointer-events-none absolute inset-[-11.54%_-6.63%_-34.62%_-5.16%]">
                  <Image
                    src={assets.exploreCtaButtonBg}
                    alt=""
                    width={181}
                    height={52}
                    className="block size-full max-w-none"
                  />
                </span>
                <span className="relative z-10 translate-x-1 whitespace-nowrap text-base leading-[1.5] font-medium text-white">
                  {exploreCta.label}
                </span>
              </span>
            </span>
          </LinkTo>
        </div>
      </div>
    </SectionScrollProvider>
  );
}