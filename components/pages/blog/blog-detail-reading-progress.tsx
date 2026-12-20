"use client";

import { useBlogReadingProgress } from "@/hooks/use-blog-reading-progress";
import type { BlogArticleDetail } from "@/types/blog/article";
import { cn } from "@/lib/utils";

const BLOG_ARTICLE_ROOT_ID = "blog-detail-article";

type BlogDetailReadingProgressProps = {
  article: BlogArticleDetail;
  className?: string;
};

export function BlogDetailReadingProgress({
  article,
  className,
}: BlogDetailReadingProgressProps) {
  const { progressPercent, minutesRemaining } = useBlogReadingProgress(
    BLOG_ARTICLE_ROOT_ID,
    article.readMinutes,
  );

  const readTimeLabel =
    minutesRemaining <= 0
      ? "Done reading"
      : minutesRemaining >= article.readMinutes
        ? `${article.readMinutes} Min Total Read`
        : `${minutesRemaining} Min Left to Read`;

  return (
    <div className={cn("flex w-full flex-col gap-3", className)}>
      <p className="text-base font-medium leading-[1.3] text-[#202020]">
        <span>{readTimeLabel}</span>
        {minutesRemaining > 0 && minutesRemaining < article.readMinutes ? (
          <span className="font-normal text-[#888e9c]">
            {" "}
            · {article.readMinutes} min total
          </span>
        ) : null}
      </p>
      <div className="h-[15px] rounded-full bg-[rgba(62,62,62,0.14)] p-1">
        <div
          className="h-[7px] rounded bg-[#202020] transition-[width] duration-150 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}