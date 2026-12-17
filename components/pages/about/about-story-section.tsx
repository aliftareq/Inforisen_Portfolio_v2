"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { aboutPageData } from "@/data/about/page";
import { cn } from "@/lib/utils";
import "@/styles/about-story-section.css";

export function AboutStorySection() {
  const { story } = aboutPageData;
  const { header, headline, cta, tabs, cards, assets } = story;
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "beginning");
  const activeHeroImage = useMemo(
    () => tabs.find((tab) => tab.id === activeTab)?.heroImage ?? tabs[0]?.heroImage,
    [activeTab, tabs],
  );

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
                <span className="text-sm font-headline text-[#4f586d]">
                  {header.index}
                </span>
                <span className="section-meta-title">{header.title}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-start">
            <h2 className="font-sans text-[clamp(2.25rem,5vw,48px)] leading-[1.1] font-headline text-black">
              {headline.lineOne}
              <br />
              <HeadingScriptAccent>
                {headline.accent}
              </HeadingScriptAccent>
            </h2>
            <SplitCtaButton
              href={cta.href}
              label={cta.label}
              className="shrink-0"
            />
          </div>
        </div>

        <div className="flex w-full flex-col gap-8">
          <div className="hidden w-full gap-4 lg:grid lg:grid-cols-[550px_1fr_1fr]">
            <div aria-hidden className="hidden lg:block" />
            <div className="relative col-span-2 grid grid-cols-2 gap-4">
              <StoryTabLine />
              {tabs.map((tab) => (
                <StoryTabButton
                  key={tab.id}
                  tab={tab}
                  active={activeTab === tab.id}
                  onSelect={() => setActiveTab(tab.id)}
                />
              ))}
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-3 lg:hidden">
            {tabs.map((tab) => (
              <StoryTabButton
                key={tab.id}
                tab={tab}
                active={activeTab === tab.id}
                onSelect={() => setActiveTab(tab.id)}
                className="w-full justify-self-stretch text-center"
              />
            ))}
          </div>

          <div className="grid w-full gap-4 lg:grid-cols-[550px_1fr_1fr]">
            <div className="relative col-span-2 h-[min(448px,70vw)] overflow-hidden rounded-3xl bg-[#d9d9d9] lg:col-span-1 lg:row-span-1 lg:h-[448px]">
              <AnimatePresence mode="sync" initial={false}>
                <motion.div
                  key={activeTab}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {activeHeroImage ? (
                    <Image
                      src={activeHeroImage}
                      alt=""
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 550px"
                    />
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </div>
            {cards.map((card, index) => {
              const tab = tabs[index];
              const isActive = tab != null && activeTab === tab.id;

              return (
                <article
                  key={card.title}
                  role="button"
                  tabIndex={0}
                  onClick={() => tab && setActiveTab(tab.id)}
                  onKeyDown={(event) => {
                    if (tab && (event.key === "Enter" || event.key === " ")) {
                      event.preventDefault();
                      setActiveTab(tab.id);
                    }
                  }}
                  className={cn(
                    "relative flex h-[448px] flex-col justify-end rounded-3xl p-5 transition-[opacity,background-color] duration-200",
                    isActive
                      ? "about-story-card--active"
                      : "border border-[rgba(226,226,226,0.13)] bg-[#f6f6f6] opacity-[0.72]",
                  )}
                >
                  {isActive ? (
                    <span
                      className="absolute top-0 left-5 hidden h-8 w-px -translate-y-full bg-gradient-to-b from-[#1486ff] to-[#76b8ff] lg:block"
                      aria-hidden
                    />
                  ) : null}
                  <div
                    className={cn(
                      "absolute top-5 left-1/2 flex w-[calc(100%-40px)] max-w-[327px] -translate-x-1/2 items-center justify-center rounded-2xl px-10 py-5 transition-colors",
                      isActive
                        ? "bg-[rgba(33,140,255,0.22)]"
                        : "bg-[rgba(33,140,255,0.12)]",
                    )}
                  >
                    <h3 className="text-center text-lg font-headline leading-[1.3] text-black">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-base leading-[1.35] text-[#13203b]">
                    {card.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

type StoryTab = (typeof aboutPageData.story.tabs)[number];

function StoryTabButton({
  tab,
  active,
  onSelect,
  className,
}: {
  tab: StoryTab;
  active: boolean;
  onSelect: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={cn(
        "relative z-10 justify-self-start rounded-xl px-5 py-3 text-base font-headline leading-[1.35] shadow-[0px_4.447px_13.341px_rgba(0,0,0,0.16)] transition-colors",
        active
          ? "bg-gradient-to-b from-[#1486ff] to-[#76b8ff] text-white"
          : "bg-gradient-to-b from-[rgba(20,134,255,0.2)] to-[rgba(118,184,255,0.2)] text-[#343e56] backdrop-blur-[50px]",
        className,
      )}
    >
      {tab.label}
    </button>
  );
}

function StoryTabLine() {
  return (
    <span
      className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#dfe0e4]"
      aria-hidden
    />
  );
}