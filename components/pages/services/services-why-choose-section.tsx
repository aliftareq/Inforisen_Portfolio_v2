import Image from "next/image";

import { servicesPageData } from "@/data/services/page";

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

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-9">
          <div className="relative h-[280px] w-full overflow-hidden rounded-2xl lg:h-[420px] lg:w-[722px] lg:shrink-0">
            <Image
              src={assets.meetingImage}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 722px"
            />
          </div>

          <div className="flex flex-1 flex-col gap-3 rounded-3xl bg-[#ededed] p-3">
            {items.map((item) => (
              <div key={item.index} className="flex gap-3">
                <div className="relative h-[210px] w-9 shrink-0">
                  <span
                    className="absolute inset-0 rounded-[100px] bg-white"
                    aria-hidden
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-between py-4">
                    <span className="text-sm font-medium text-[#202020]">
                      {item.index}
                    </span>
                    <div className="flex flex-col gap-[3px]">
                      <span className="h-0.5 w-[19px] rounded-full bg-[#202020]" />
                      <span className="h-0.5 w-[19px] rounded-full bg-[#202020]" />
                      <span className="h-0.5 w-[19px] rounded-full bg-[#dedede]" />
                    </div>
                  </div>
                </div>
                <div className="flex min-h-[210px] flex-1 flex-col justify-between rounded-2xl bg-white p-5">
                  <div className="flex size-9 items-center justify-center rounded-[9px] bg-[#f2f2f2]">
                    <Image
                      src={assets.featureIcon}
                      alt=""
                      width={20}
                      height={20}
                      className="size-5"
                    />
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-xl font-medium leading-[1.35] text-[#222e48]">
                      {item.title}
                    </h3>
                    <p className="text-base leading-[1.3] text-[#404a60]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}