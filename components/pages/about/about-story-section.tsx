"use client";

import Image from "next/image";
import { useState } from "react";

import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { aboutPageData } from "@/data/about/page";
import { cn } from "@/lib/utils";

export function AboutStorySection() {
  const { story } = aboutPageData;
  const { header, headline, cta, tabs, heroImage, cards, assets } = story;
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "beginning");

  return (
    <section className="w-full bg-white py-16 lg:py-[100px]">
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

          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-start">
            <h2 className="text-[clamp(2.25rem,5vw,48px)] leading-[1.1] font-[510] text-black">
              {headline.lineOne}
              <br />
              <span className="font-script text-brand not-italic">
                {headline.accent}
              </span>
            </h2>
            <SplitCtaButton
              href={cta.href}
              label={cta.label}
              arrowSrc={assets.ctaArrow}
              buttonBgSrc={assets.ctaButtonBg}
              labelClassName="text-white"
              className="shrink-0"
            />
          </div>
        </div>

        <div className="flex w-full flex-col items-end gap-8">
          <div className="relative ml-auto flex w-full max-w-[754px] items-center">
            <StoryTabLine />
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative z-10 rounded-xl px-5 py-3 text-base font-[510] leading-[1.35] shadow-[0px_4.447px_13.341px_rgba(0,0,0,0.16)] transition-colors",
                  index > 0 && "ml-[85px]",
                  activeTab === tab.id
                    ? "bg-gradient-to-b from-[#1486ff] to-[#76b8ff] text-white"
                    : "bg-gradient-to-b from-[rgba(20,134,255,0.2)] to-[rgba(118,184,255,0.2)] text-[#343e56] backdrop-blur-[50px]",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid w-full gap-4 lg:grid-cols-[550px_1fr_1fr]">
            <div className="relative h-[min(448px,70vw)] overflow-hidden rounded-3xl bg-[#d9d9d9] lg:h-[448px]">
              <Image
                src={heroImage}
                alt=""
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 550px"
              />
            </div>
            {cards.map((card) => (
              <article
                key={card.title}
                className="relative flex h-[448px] flex-col justify-end rounded-3xl border border-[rgba(226,226,226,0.13)] bg-[#f6f6f6] p-5"
              >
                <div className="absolute top-5 left-1/2 flex w-[calc(100%-40px)] max-w-[327px] -translate-x-1/2 items-center justify-center rounded-2xl bg-[rgba(33,140,255,0.12)] px-10 py-5">
                  <h3 className="text-center text-lg font-[510] leading-[1.3] text-black">
                    {card.title}
                  </h3>
                </div>
                <p className="text-base leading-[1.35] text-[#13203b]">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StoryTabLine() {
  return (
    <span
      className="pointer-events-none absolute right-0 left-0 top-1/2 h-px -translate-y-1/2 bg-[#dfe0e4]"
      aria-hidden
    />
  );
}