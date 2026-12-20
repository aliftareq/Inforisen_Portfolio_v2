"use client";

import Image from "next/image";
import { useState } from "react";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { LinkTo } from "@/components/shared/link-to";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
import { BlogDetailReadingProgress } from "@/components/pages/blog/blog-detail-reading-progress";
import { openBlogAiSummary } from "@/lib/blog/open-ai-summary";
import type { BlogArticleDetail } from "@/types/blog/article";
import { cn } from "@/lib/utils";

const detailAssetBase = "/images/pages/blog/detail";

type BlogDetailSidebarProps = {
  article: BlogArticleDetail;
};

export function BlogDetailSidebar({ article }: BlogDetailSidebarProps) {
  const [activeTocId, setActiveTocId] = useState(
    article.tableOfContents[0]?.id ?? "",
  );
  const [activeSummaryId, setActiveSummaryId] = useState(
    article.aiSummary.find((item) => item.active)?.id ??
      article.aiSummary[0]?.id,
  );

  const handleAiSummaryClick = (providerId: string) => {
    setActiveSummaryId(providerId);
    openBlogAiSummary(article, providerId);
  };

  const scrollToSection = (tocId: string) => {
    setActiveTocId(tocId);
    const targetId = tocId.startsWith("engage-audience")
      ? "engage-audience"
      : tocId;
    document.getElementById(targetId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <aside className="flex w-full max-w-[460px] flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
      <div className="flex flex-col gap-5">
        <BlogDetailReadingProgress article={article} />

        <div className="hidden flex-col gap-4 lg:flex">
          <h2 className="text-xl font-medium leading-[1.5] text-[#202020]">
            Table of contents
          </h2>
          <ul className="flex flex-col gap-3">
            {article.tableOfContents.map((item) => {
              const isActive = activeTocId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={cn(
                      "w-full rounded-xl px-4 py-4 text-left text-sm font-headline leading-[1.35] backdrop-blur-[100px] transition-colors",
                      isActive
                        ? "bg-black text-white"
                        : "bg-[#f5f6f7] text-[#202020]",
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-headline leading-[1.3] text-[#202020]">
          AI Summery
        </h2>
        <div className="flex flex-nowrap gap-2 lg:flex-wrap lg:gap-3">
          {article.aiSummary.map((option) => {
            const isActive = activeSummaryId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleAiSummaryClick(option.id)}
                className="shrink-0 rounded-[33px] bg-[#f5f5f5] p-0.5 lg:p-1"
              >
                <span
                  className={cn(
                    "flex items-center gap-1 rounded-full py-1.5 pr-2 pl-2 text-xs font-headline shadow-[0px_2px_3px_rgba(183,183,183,0.25)] sm:gap-1.5 sm:py-2 sm:pr-3 sm:pl-2.5 sm:text-sm",
                    isActive
                      ? "bg-[#202020] text-white"
                      : "bg-white text-[#202020]",
                  )}
                >
                  <span className="relative flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-[rgba(0,0,0,0.06)]">
                    <Image
                      src={option.iconSrc}
                      alt=""
                      width={20}
                      height={20}
                      className="size-full object-contain"
                    />
                  </span>
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative h-[314px] w-full overflow-hidden rounded-[20px] bg-[#050e19]">
        <div
          className="pointer-events-none absolute top-[-276px] left-[-192px] h-[358px] w-[728px] rounded-full bg-[rgba(27,137,255,0.41)] blur-[50px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute top-[-79px] right-[-104px] h-[130px] w-[264px] rounded-full bg-[rgba(27,137,255,0.41)] blur-[50px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-[-15px] left-[276px] h-[230px] w-[469px] rounded-full bg-[rgba(27,137,255,0.41)] blur-[50px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-[-47px] left-[-116px] h-[102px] w-[206px] rounded-full bg-[rgba(27,137,255,0.41)] blur-[50px]"
          aria-hidden
        />
        <Image
          src={`${detailAssetBase}/sidebar-avatar.png`}
          alt=""
          width={122}
          height={183}
          className="pointer-events-none absolute right-0 bottom-0 h-[183px] w-[122px] object-cover object-center -scale-y-100 rotate-180"
        />
        <div className="relative z-[1] flex h-full w-full max-w-[400px] flex-col items-start justify-between p-5 lg:px-[30px] lg:py-[31px]">
          <div className="flex w-full flex-col gap-3">
            <p className="text-[28px] font-medium leading-[1.2] text-white max-lg:text-[1.5rem] max-lg:leading-[1.3]">
              <span className="block lg:inline">
                {article.sidebarCta.titlePrefix.trim()}
              </span>
              <span className="block lg:inline">
                <HeadingScriptAccent>
                  {article.sidebarCta.titleAccent}
                </HeadingScriptAccent>
                <span className="lg:hidden">
                  {" "}
                  {article.sidebarCta.titleSuffix.trim()}
                </span>
              </span>
              <span className="hidden lg:inline">
                {article.sidebarCta.titleSuffix}
              </span>
            </p>
            <p className="text-sm leading-[1.35] text-[#dfe0e4]">
              {article.sidebarCta.description}
            </p>
          </div>
          <SplitCtaButton
            href={article.sidebarCta.href}
            label={article.sidebarCta.label}
            variant="white"
          />
        </div>
      </div>
    </aside>
  );
}