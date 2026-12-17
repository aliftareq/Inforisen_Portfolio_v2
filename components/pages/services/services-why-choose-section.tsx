import Image from "next/image";

import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";
import { SplitNumberedCardList } from "@/components/shared/split-numbered-card-list";
import { ServicesWhyChooseDesktopRow } from "@/components/pages/services/services-why-choose-desktop-row";
import { servicesPageData } from "@/data/services/page";

export function ServicesWhyChooseSection() {
  const { whyChoose } = servicesPageData;
  const { header, headline, description, items, assets } = whyChoose;

  return (
    <section className="w-full overflow-visible bg-[#f7f7f7] py-16 lg:py-[100px]">
      <div className="info_container flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col gap-8 lg:gap-[34px]">
          <div className="flex w-full items-end justify-between border-b border-dashed border-[#c1c4cc] pb-4">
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
                <span className="text-sm font-headline text-[#4f586d]">
                  {header.index}
                </span>
                <span className="text-base font-headline text-brand">
                  {header.title}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:gap-10">
            <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-headline text-black">
              <span className="block whitespace-nowrap">{headline.lineOne}</span>
              <HeadingScriptAccent className="block">
                {headline.accent}
              </HeadingScriptAccent>
            </h2>
            <p className="max-w-[556px] text-base leading-[1.5] text-[#222e48]">
              {description}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="relative h-[280px] w-full overflow-hidden rounded-2xl lg:hidden">
            <Image
              src={assets.meetingImage}
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>

          <div className="lg:hidden">
            <SplitNumberedCardList
              className="rounded-[24px] bg-[#ededed] p-3"
              items={items.map((item) => ({
                id: item.index,
                number: item.index,
                icon: assets.featureIcon,
                title: item.title,
                description: item.description,
              }))}
            />
          </div>

          <ServicesWhyChooseDesktopRow
            meetingImageSrc={assets.meetingImage}
            featureIconSrc={assets.featureIcon}
            items={items}
          />
        </div>
      </div>
    </section>
  );
}