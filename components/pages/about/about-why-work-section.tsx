import Image from "next/image";

import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { aboutPageData } from "@/data/about/page";

export function AboutWhyWorkSection() {
  const { whyWork } = aboutPageData;
  const { header, headline, description, cta, features, assets } = whyWork;

  return (
    <section className="w-full bg-[#f7f7f7] py-16 lg:py-[100px]">
      <div className="info_container flex flex-col gap-12 lg:gap-[60px]">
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
              <span className="text-sm font-headline leading-[1.35] text-[#4f586d]">
                {header.index}
              </span>
              <span className="section-meta-title">{header.title}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-12 lg:gap-[34px]">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex w-full max-w-[556px] flex-col gap-10 lg:gap-[260px]">
              <div className="flex flex-col gap-6">
                <h2 className="max-w-[542px] text-[clamp(2.25rem,5vw,48px)] leading-[1.1] font-headline text-black">
                  {headline.lineOne}
                  <HeadingScriptAccent>{headline.accent}</HeadingScriptAccent>
                </h2>
                <p className="text-base leading-[1.35] text-[#222e48]">
                  {description}
                </p>
              </div>
              <SplitCtaButton
                href={cta.href}
                label={cta.label}
                className="shrink-0 self-start"
              />
            </div>
            <div className="relative h-[280px] w-full overflow-hidden rounded-[21px] bg-white lg:h-[532px] lg:w-[617px] lg:shrink-0">
              <Image
                src={assets.meetingImage}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 617px"
              />
            </div>
          </div>

          <div className="grid gap-3 lg:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="flex items-center justify-between rounded-2xl bg-white py-3 pl-3 pr-6 shadow-[0px_2px_3px_rgba(171,171,171,0.08)]"
              >
                <span className="flex size-[54px] shrink-0 items-center justify-center rounded-lg bg-[#ebf5ff]">
                  <Image
                    src={feature.icon}
                    alt=""
                    width={32}
                    height={32}
                    className="size-8"
                  />
                </span>
                <p className="text-lg font-headline leading-[1.3] text-black">
                  {feature.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}