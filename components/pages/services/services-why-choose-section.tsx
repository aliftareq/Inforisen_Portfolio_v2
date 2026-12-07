import Image from "next/image";
import type { CSSProperties } from "react";

import { SplitNumberedCardList } from "@/components/shared/split-numbered-card-list";
import { ServicesWhyChooseStickyStack } from "@/components/pages/services/services-why-choose-sticky-stack";
import { servicesPageData } from "@/data/services/page";
import { WHY_CHOOSE_STICKY_TOP } from "@/lib/stacking-cards/constants";

export function ServicesWhyChooseSection() {
  const { whyChoose } = servicesPageData;
  const { header, headline, description, items, assets } = whyChoose;

  return (
    <section className="w-full bg-[#f7f7f7] py-16 lg:py-[100px]">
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
                <span className="text-sm font-[510] text-[#4f586d]">
                  {header.index}
                </span>
                <span className="text-base font-[510] text-brand">
                  {header.title}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:gap-10">
            <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-[510] text-black">
              {headline.lineOne}
              <br />
              <span className="font-script text-brand not-italic">
                {headline.accent}
              </span>
            </h2>
            <p className="max-w-[556px] text-base leading-[1.5] text-[#222e48]">
              {description}
            </p>
          </div>
        </div>

        <div
          className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,722px)_minmax(0,1fr)] lg:items-stretch lg:gap-9"
          style={
            {
              "--why-choose-sticky-top": WHY_CHOOSE_STICKY_TOP,
            } as CSSProperties
          }
        >
          <div className="relative min-h-0 lg:col-start-1 lg:row-start-1">
            <div
              className="lg:sticky lg:w-full"
              style={{ top: "var(--why-choose-sticky-top)" }}
            >
              <div className="relative h-[280px] w-full overflow-hidden rounded-2xl lg:h-[420px]">
                <Image
                  src={assets.meetingImage}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 722px"
                />
              </div>
            </div>
          </div>

          <div className="min-h-0 min-w-0 lg:col-start-2 lg:row-start-1">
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

            <div className="hidden lg:block">
              <ServicesWhyChooseStickyStack
                items={items}
                featureIconSrc={assets.featureIcon}
                className="rounded-[24px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}