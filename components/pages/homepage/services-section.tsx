import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import { servicesData } from "@/data/home/services";
import { cn } from "@/lib/utils";

type ServicesSectionProps = {
  className?: string;
};

function ServicePillCta({
  href,
  label,
  arrowSrc,
  buttonBgSrc,
  labelClassName,
}: {
  href: string;
  label: string;
  arrowSrc: string;
  buttonBgSrc: string;
  labelClassName: string;
}) {
  return (
    <LinkTo
      href={href}
      className="relative inline-grid h-[52px] grid-cols-[max-content_max-content] place-items-start leading-none"
    >
      <span className="relative col-1 row-1 h-[52px] w-[59.289px]">
        <span className="absolute inset-[-11.54%_-30.46%_-34.62%_-20.24%]">
          <Image
            src={arrowSrc}
            alt=""
            width={59}
            height={52}
            className="block size-full max-w-none"
          />
        </span>
      </span>
      <span className="relative col-1 row-1 ml-[47.08px] h-[52px] w-[163.917px]">
        <span className="absolute top-0 left-[6.91px] flex h-[52px] w-[157px] items-center justify-center">
          <span className="pointer-events-none absolute inset-[-11.54%_-7.64%_-34.62%_-6%]">
            <Image
              src={buttonBgSrc}
              alt=""
              width={157}
              height={52}
              className="block size-full max-w-none"
            />
          </span>
          <span
            className={cn(
              "relative z-10 whitespace-nowrap text-base leading-[1.35] font-[510]",
              labelClassName,
            )}
          >
            {label}
          </span>
        </span>
      </span>
    </LinkTo>
  );
}

function StackedCardPreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto h-[326px] w-full max-w-[520px] shrink-0",
        className,
      )}
      aria-hidden
    >
      <div className="absolute top-[17px] left-0 flex h-[326px] w-full max-w-[502px] items-center justify-center">
        <div className="h-[296px] w-[min(484px,92%)] rotate-[3.58deg] rounded-xl border border-white bg-white" />
      </div>
      <div className="absolute top-[17px] left-1 flex h-[317px] w-full max-w-[505px] items-center justify-center">
        <div className="h-[296px] w-[min(492px,94%)] -rotate-[2.5deg] rounded-xl border border-white bg-white" />
      </div>
      <div className="absolute top-0 left-[19px] flex h-[326px] w-full max-w-[502px] items-center justify-center">
        <div className="h-[296px] w-[min(484px,92%)] rotate-[3.58deg] rounded-xl border border-white bg-white" />
      </div>
    </div>
  );
}

export function ServicesSection({ className }: ServicesSectionProps) {
  const {
    header,
    headline,
    description,
    featured,
    marquee,
    exploreCta,
    assets,
  } = servicesData;

  const positionLabel = String(featured.position).padStart(2, "0");
  const totalLabel = String(featured.total);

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
    <section
      className={cn("relative w-full bg-white text-[#222e48]", className)}
      aria-labelledby="services-section-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col items-center gap-12 overflow-x-clip pt-[100px] pb-12">
        <div className="flex w-full min-w-0 flex-col gap-12 lg:gap-16">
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
                    id="services-section-title"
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
              <p className="max-w-[556px] text-base leading-[1.35] font-normal text-[#222e48]">
                {description}
              </p>
            </div>
          </div>

          <div className="flex w-full min-w-0 flex-col items-stretch justify-between gap-10 rounded-[24px] bg-black p-6 sm:p-[34px] lg:flex-row lg:items-center lg:gap-8">
            <div className="flex w-full min-w-0 max-w-[433px] flex-col gap-8">
              <div className="flex flex-col gap-[18px]">
                <div className="flex flex-col gap-6">
                  <p className="font-jakarta text-[28px] leading-none font-semibold text-white">
                    <span>{positionLabel}</span>
                    <span className="text-lg text-white/45"> / </span>
                    <span className="text-lg">{totalLabel}</span>
                  </p>
                  <div className="flex flex-col gap-3">
                    <h3
                      id="featured-service-title"
                      className="font-jakarta text-[28px] leading-[1.5] font-semibold text-white"
                    >
                      {featured.title}
                    </h3>
                    <p className="text-base leading-[1.5] font-normal text-[#e3e3e3]">
                      {featured.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {featured.tags.map((tag, tagIndex) => (
                    <span
                      key={`${tag}-${tagIndex}`}
                      className="rounded-lg border border-white/8 bg-[rgba(242,242,242,0.21)] px-[14px] py-2 text-base leading-[1.5] font-[510] text-white backdrop-blur-[25px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <ServicePillCta
                href={featured.cta.href}
                label={featured.cta.label}
                arrowSrc={assets.featuredCtaArrow}
                buttonBgSrc={assets.featuredCtaButtonBg}
                labelClassName="text-black"
              />
            </div>

            <StackedCardPreview />
          </div>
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
    </section>
  );
}