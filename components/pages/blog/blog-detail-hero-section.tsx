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
import type { BlogArticleDetail } from "@/types/blog/article";
import type { AboutPageData } from "@/types/about/page";
import { cn } from "@/lib/utils";
import "@/styles/services-hero-frame.css";

type BlogDetailHeroSectionProps = {
  article: BlogArticleDetail;
};

export function BlogDetailHeroSection({ article }: BlogDetailHeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.12 });
  const { hero } = blogPageData;
  const { assets } = hero;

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
      className="sky-hero relative isolate w-full overflow-hidden bg-[#f5f5f5] pb-10 sm:pb-14"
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
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[796px] flex-col items-center gap-11 px-4 pt-[max(6.5rem,calc(env(safe-area-inset-top)+5rem))] sm:pt-[161px]"
      >
        <div className="flex w-full flex-col items-center gap-5">
          <nav
            aria-label="Breadcrumb"
            className="pointer-events-auto rounded-lg bg-white px-4 py-2.5"
          >
            <ol className="flex items-center gap-1 text-base font-medium leading-[1.35]">
              <li>
                <LinkTo href="/" className="text-[#888e9c]">
                  Home
                </LinkTo>
              </li>
              <BreadcrumbArrow muted />
              <li>
                <LinkTo href="/blog" className="text-[#888e9c]">
                  Blog
                </LinkTo>
              </li>
              <BreadcrumbArrow />
              <li className="text-brand">Blog details</li>
            </ol>
          </nav>

          <h1 className="max-w-[712px] text-center text-[clamp(2rem,5vw,54px)] font-semibold leading-[1.3] text-black">
            {article.heroTitle.prefix}{" "}
            <HeadingScriptAccent>
              {article.heroTitle.accentPart}
            </HeadingScriptAccent>
          </h1>

          <div className="pointer-events-auto w-full max-w-[750px] rounded-2xl border border-[rgba(221,221,221,0.39)] bg-white px-6 py-6 shadow-[0px_2px_4px_rgba(0,0,0,0.12)] sm:px-[34px] sm:py-6">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-6 text-[#202020] sm:grid-cols-3 sm:gap-4">
              <MetaItem label="Author" value={article.authorName} />
              <MetaItem label="Publish date" value={article.publishedAt} />
              <MetaItem
                className="col-span-2 sm:col-span-1"
                label="Latest Update"
                value={article.updatedAt}
              />
            </dl>
          </div>
        </div>
      </ServicesHeroContentReveal>

      <div className="info_container relative z-10 mt-6 sm:mt-8">
        <div className="relative h-[min(460px,56vw)] w-full overflow-hidden rounded-[28px] bg-[#f2f2f2] sm:h-[460px]">
          <Image
            src={article.featuredImageSrc}
            alt=""
            fill
            priority
            sizes="(max-width: 1320px) 100vw, 1320px"
            className="object-cover object-center"
          />
        </div>
      </div>

      <SkyHeroBottomBlend />
    </section>
  );
}

function MetaItem({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-1 text-center",
        className,
      )}
    >
      <dt className="text-sm font-headline leading-[1.35]">{label}</dt>
      <dd className="text-lg font-headline leading-[1.3]">{value}</dd>
    </div>
  );
}

function BreadcrumbArrow({ muted = false }: { muted?: boolean }) {
  return (
    <li aria-hidden className="flex size-4 shrink-0 items-center justify-center">
      <Image
        src={
          muted
            ? "/images/pages/blog/detail/breadcrumb-muted.svg"
            : blogPageData.hero.assets.breadcrumbArrow
        }
        alt=""
        width={9}
        height={5}
        className="-rotate-90"
      />
    </li>
  );
}