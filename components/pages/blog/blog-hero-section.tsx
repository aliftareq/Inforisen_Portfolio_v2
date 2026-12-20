"use client";

import Image from "next/image";
import { useInView } from "motion/react";
import { useRef } from "react";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { HeroAsciiFrameShell } from "@/components/shared/hero-ascii-frame-shell";
import { SkyHeroAscii } from "@/components/shared/sky-hero-ascii";
import { AboutHeroBackground } from "@/components/pages/about/about-hero-background";
import { ServicesHeroContentReveal } from "@/components/pages/services/services-hero-content-reveal";
import { LinkTo } from "@/components/shared/link-to";
import { SkyHeroBottomBlend } from "@/components/shared/sky-hero-bottom-blend";
import { blogPageData } from "@/data/blog/page";
import type { AboutPageData } from "@/types/about/page";
import "@/styles/services-hero-frame.css";

export function BlogHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const { hero } = blogPageData;
  const { breadcrumb, headline, description, search, assets } = hero;

  const backgroundAssets: AboutPageData["hero"]["assets"] = {
    skyEllipses: assets.skyEllipses,
    heroBackground: assets.heroBackground,
    breadcrumbArrow: assets.breadcrumbArrow,
    ctaArrow: "",
    ctaButtonBg: "",
  };

  return (
    <section
      ref={sectionRef}
      className="sky-hero relative isolate grid h-[min(920px,100svh)] min-h-[640px] w-full overflow-x-clip overflow-y-visible bg-[#f5f5f5] sm:h-[920px] sm:min-h-0"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(244, 244, 245, 0.35) 42.693%, rgba(155, 203, 255, 0.35) 100%), linear-gradient(90deg, rgb(245, 245, 245) 0%, rgb(245, 245, 245) 100%)",
      }}
    >
      <div className="absolute inset-0 z-0" aria-hidden>
        <AboutHeroBackground assets={backgroundAssets} skyOnly />
      </div>

      <div className="absolute inset-0 z-[2]" aria-hidden>
        <AboutHeroBackground assets={backgroundAssets} sceneOnly />
      </div>

      <HeroAsciiFrameShell
        active={inView}
        className="services-hero-frame-viewport pointer-events-none absolute inset-0 z-[3]"
      >
        <SkyHeroAscii />
      </HeroAsciiFrameShell>

      <ServicesHeroContentReveal
        active={inView}
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[796px] flex-col items-center gap-5 px-4 pt-[max(6.5rem,calc(env(safe-area-inset-top)+5rem))] sm:pt-[160px]"
      >
        <div className="flex w-full flex-col items-center gap-5 sm:gap-6">
          <div className="pointer-events-auto rounded-lg bg-white px-4 py-2">
            <div className="flex items-center gap-1 text-base font-medium leading-[1.35]">
              <LinkTo href={breadcrumb.homeHref} className="text-[#888e9c]">
                Home
              </LinkTo>
              <span className="flex size-4 shrink-0 items-center justify-center">
                <Image
                  src={assets.breadcrumbArrow}
                  alt=""
                  width={9}
                  height={5}
                  className="-rotate-90"
                />
              </span>
              <span className="text-brand">{breadcrumb.currentLabel}</span>
            </div>
          </div>

          <div className="flex w-full flex-col items-center gap-4 sm:gap-4">
            <h1 className="max-w-[712px] text-center text-[clamp(2rem,5vw,54px)] font-semibold leading-[1.3] text-black">
              {headline.prefix}{" "}
              <HeadingScriptAccent className="lg:block">
                {headline.accentPart}
              </HeadingScriptAccent>
            </h1>
            <p className="max-w-[764px] text-center text-base font-medium leading-[1.35] text-[#343e56]">
              {description}
            </p>
          </div>
        </div>

        <form
          className="pointer-events-auto flex w-full max-w-[618px] items-center justify-between gap-2 rounded-2xl border border-[#ebecef] bg-white py-2 pr-2 pl-5 shadow-[0px_4px_12px_-4px_rgba(255,255,255,0.08)]"
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="sr-only" htmlFor="blog-hero-search">
            {search.placeholder}
          </label>
          <input
            id="blog-hero-search"
            type="search"
            name="q"
            placeholder={search.placeholder}
            className="min-w-0 flex-1 bg-transparent text-base leading-[1.35] text-[#222e48] outline-none placeholder:text-[#222e48]"
          />
          <button
            type="submit"
            className="relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#1486ff] to-[#76b8ff] shadow-[0px_4px_8px_-4px_rgba(0,0,0,0.6),inset_0px_1px_0px_rgba(255,255,255,0.12)]"
            aria-label={search.submitLabel}
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-white">
              <Image
                src={assets.searchIcon}
                alt=""
                width={16}
                height={16}
                className="size-4"
              />
            </span>
          </button>
        </form>
      </ServicesHeroContentReveal>

      <SkyHeroBottomBlend />
    </section>
  );
}