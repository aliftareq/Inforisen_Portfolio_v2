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

  const [mobileIndex, setMobileIndex] = useState(0);
  const [desktopPairIndex, setDesktopPairIndex] = useState(0);

  const mobilePost = posts[mobileIndex];
  const canMobileBack = mobileIndex > 0;
  const canMobileForward = mobileIndex < posts.length - 1;

  const currentPair = pairs[desktopPairIndex] ?? [];
  const canDesktopBack = desktopPairIndex > 0;
  const canDesktopForward = desktopPairIndex < pairs.length - 1;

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
          <CarouselControls
            className="hidden lg:flex"
            canGoBack={canDesktopBack}
            canGoForward={canDesktopForward}
            onBack={() =>
              setDesktopPairIndex((index) => Math.max(0, index - 1))
            }
            onForward={() =>
              setDesktopPairIndex((index) =>
                Math.min(pairs.length - 1, index + 1),
              )
            }
          />
        </div>

        <div className="flex flex-col gap-6 lg:hidden">
          {mobilePost ? <BlogPostCard post={mobilePost} /> : null}
          <CarouselControls
            className="justify-center"
            canGoBack={canMobileBack}
            canGoForward={canMobileForward}
            onBack={() => setMobileIndex((index) => Math.max(0, index - 1))}
            onForward={() =>
              setMobileIndex((index) => Math.min(posts.length - 1, index + 1))
            }
          />
        </div>

        <div className="hidden grid-cols-2 gap-4 lg:grid">
          {currentPair.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}

const relatedIconBase = "/images/pages/blog/detail";

function CarouselControls({
  canGoBack,
  canGoForward,
  onBack,
  onForward,
  className,
}: {
  canGoBack: boolean;
  canGoForward: boolean;
  onBack: () => void;
  onForward: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <CarouselButton
        direction="prev"
        disabled={!canGoBack}
        onClick={onBack}
      />
      <CarouselButton
        direction="next"
        disabled={!canGoForward}
        onClick={onForward}
      />
    </div>
  );
}

function CarouselButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  const isPrev = direction === "prev";

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={
        direction === "prev" ? "Previous related blogs" : "Next related blogs"
      }
      className={cn(
        "group relative flex size-[41px] shrink-0 items-center justify-center rounded-[20.5px] bg-[#f6f6f6] shadow-[0px_2px_3px_rgba(18,50,98,0.12)] transition-[background,box-shadow] outline-none",
        !disabled &&
          "enabled:hover:bg-gradient-to-b enabled:hover:from-[#1486ff] enabled:hover:to-[#76b8ff] enabled:hover:shadow-none enabled:active:bg-gradient-to-b enabled:active:from-[#1486ff] enabled:active:to-[#76b8ff] enabled:active:shadow-none focus-visible:bg-gradient-to-b focus-visible:from-[#1486ff] focus-visible:to-[#76b8ff] focus-visible:shadow-none focus-visible:ring-2 focus-visible:ring-[#1486ff]/25 focus-visible:ring-offset-2",
        disabled && "cursor-not-allowed opacity-40",
      )}
    >
      <span className="relative size-6">
        <Image
          src={`${relatedIconBase}/related-prev.svg`}
          alt=""
          width={24}
          height={24}
          className={cn(
            "absolute inset-0 size-6 transition-opacity group-hover:opacity-0 group-active:opacity-0 group-focus-visible:opacity-0",
            isPrev ? "-rotate-90" : "rotate-90",
          )}
        />
        <Image
          src={`${relatedIconBase}/related-next.svg`}
          alt=""
          width={24}
          height={24}
          className={cn(
            "absolute inset-0 size-6 opacity-0 transition-opacity group-hover:opacity-100 group-active:opacity-100 group-focus-visible:opacity-100",
            isPrev ? "-rotate-90" : "rotate-90",
          )}
        />
      </span>
    </button>
  );
}