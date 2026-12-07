"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { BlogPostCard } from "@/components/shared/blog-post-card";
import type { BlogPostPreview } from "@/types/blog/post";
import { cn } from "@/lib/utils";

type BlogRelatedSectionProps = {
  posts: BlogPostPreview[];
};

export function BlogRelatedSection({ posts }: BlogRelatedSectionProps) {
  const pairs = useMemo(() => {
    const chunks: BlogPostPreview[][] = [];
    for (let i = 0; i < posts.length; i += 2) {
      chunks.push(posts.slice(i, i + 2));
    }
    return chunks.length ? chunks : [[]];
  }, [posts]);

  const [pairIndex, setPairIndex] = useState(0);
  const currentPair = pairs[pairIndex] ?? [];
  const canGoBack = pairIndex > 0;
  const canGoForward = pairIndex < pairs.length - 1;

  return (
    <section
      className="bg-white pb-16 pt-10 sm:pb-20 sm:pt-[60px]"
      aria-labelledby="related-blogs-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="related-blogs-title"
            className="text-[clamp(1.75rem,4vw,32px)] font-[590] leading-[1.2] text-[#202020]"
          >
            Related Blogs
          </h2>
          <div className="flex items-center gap-2">
            <CarouselButton
              direction="prev"
              disabled={!canGoBack}
              onClick={() => setPairIndex((index) => Math.max(0, index - 1))}
            />
            <CarouselButton
              direction="next"
              disabled={!canGoForward}
              primary
              onClick={() =>
                setPairIndex((index) => Math.min(pairs.length - 1, index + 1))
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-4">
          {currentPair.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CarouselButton({
  direction,
  disabled,
  primary = false,
  onClick,
}: {
  direction: "prev" | "next";
  disabled: boolean;
  primary?: boolean;
  onClick: () => void;
}) {
  const iconSrc =
    direction === "prev"
      ? "/images/pages/blog/detail/related-prev.svg"
      : "/images/pages/blog/detail/related-next.svg";

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous related blogs" : "Next related blogs"}
      className={cn(
        "flex size-[38px] items-center justify-center rounded-[20.5px] shadow-[0px_2px_6px_rgba(18,50,98,0.12)] transition-opacity sm:size-[41px]",
        primary
          ? "bg-gradient-to-b from-[#1486ff] to-[#76b8ff]"
          : "bg-[#f6f6f6]",
        disabled && "cursor-not-allowed opacity-40",
      )}
    >
      <Image src={iconSrc} alt="" width={24} height={24} className="size-6" />
    </button>
  );
}