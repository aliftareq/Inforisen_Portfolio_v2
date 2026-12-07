"use client";

import Image from "next/image";
import { useState } from "react";

import { LinkTo } from "@/components/shared/link-to";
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

  const progressPercent = 20;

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
        <div className="flex flex-col gap-3">
          <p className="text-base font-medium leading-[1.3] text-[#202020]">
            {article.readMinutes} Min Total Read
          </p>
          <div className="h-[15px] rounded-full bg-[rgba(62,62,62,0.14)] p-1">
            <div
              className="h-[7px] rounded bg-[#202020]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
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
                      "w-full rounded-xl px-4 py-4 text-left text-sm font-[510] leading-[1.35] backdrop-blur-[100px] transition-colors",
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
        <h2 className="text-lg font-[510] leading-[1.3] text-[#202020]">
          AI Summery
        </h2>
        <div className="flex flex-wrap gap-3">
          {article.aiSummary.map((option) => {
            const isActive = activeSummaryId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setActiveSummaryId(option.id)}
                className="rounded-[33px] bg-[#f5f5f5] p-1"
              >
                <span
                  className={cn(
                    "flex items-center gap-1.5 rounded-full py-2 pr-3 pl-2.5 text-sm font-[510] shadow-[0px_2px_3px_rgba(183,183,183,0.25)]",
                    isActive
                      ? "bg-[#202020] text-white"
                      : "bg-white text-[#202020]",
                  )}
                >
                  <span className="relative flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
                    <Image
                      src={option.iconSrc}
                      alt=""
                      width={20}
                      height={20}
                      className="size-5 object-cover"
                    />
                  </span>
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative h-[314px] overflow-hidden rounded-[20px] bg-[#050e19]">
        <div
          className="pointer-events-none absolute -top-24 -left-48 size-[728px] rounded-full bg-[rgba(27,137,255,0.41)] blur-[50px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute top-12 -right-20 size-[264px] rounded-full bg-[rgba(27,137,255,0.41)] blur-[50px]"
          aria-hidden
        />
        <Image
          src={`${detailAssetBase}/sidebar-avatar.png`}
          alt=""
          width={122}
          height={183}
          className="pointer-events-none absolute right-0 bottom-0 h-[183px] w-[122px] object-cover object-center opacity-90"
        />
        <div className="relative z-[1] flex h-full flex-col justify-center gap-[82px] px-6 py-8">
          <div className="flex max-w-[400px] flex-col gap-3">
            <p className="text-[28px] font-[510] leading-[1.2] text-white">
              {article.sidebarCta.titlePrefix}
              <span className="font-script text-brand not-italic">
                {article.sidebarCta.titleAccent}
              </span>
              {article.sidebarCta.titleSuffix}
            </p>
            <p className="text-sm leading-[1.35] text-[#dfe0e4]">
              {article.sidebarCta.description}
            </p>
          </div>
          <LinkTo
            href={article.sidebarCta.href}
            className="relative inline-grid h-[52px] w-fit grid-cols-[max-content_max-content] place-items-start leading-none"
          >
            <span className="relative col-1 row-1 h-[52px] w-[64.628px]">
              <Image
                src={`${detailAssetBase}/cta-arrow.svg`}
                alt=""
                width={90}
                height={76}
                className="absolute inset-[-11.54%_-19.68%_-34.62%_-18.57%] h-auto w-auto max-w-none"
              />
            </span>
            <span className="relative col-1 row-1 ml-[51.63px] flex h-[52px] w-[178px] items-center justify-center">
              <Image
                src={`${detailAssetBase}/cta-bg.svg`}
                alt=""
                width={176}
                height={52}
                className="absolute inset-[-11.54%_-6.82%_-34.62%_-5.36%] h-auto w-auto max-w-none"
              />
              <span className="relative text-base font-[510] leading-[1.35] text-black">
                {article.sidebarCta.label}
              </span>
            </span>
          </LinkTo>
        </div>
      </div>
    </aside>
  );
}