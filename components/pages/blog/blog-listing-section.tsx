"use client";

import { useEffect, useMemo, useState } from "react";

import { BlogPostCard } from "@/components/shared/blog-post-card";
import { blogPageData } from "@/data/blog/page";
import type { BlogPostPreview } from "@/types/blog/post";
import { cn } from "@/lib/utils";

function chunkPairs(posts: BlogPostPreview[]): BlogPostPreview[][] {
  const rows: BlogPostPreview[][] = [];
  for (let i = 0; i < posts.length; i += 2) {
    rows.push(posts.slice(i, i + 2));
  }
  return rows;
}

export function BlogListingSection() {
  const { categories, posts } = blogPageData;
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?.id);
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const firstCategoryId = categories[0]?.id;
    return posts.filter((post) => {
      const matchesCategory =
        !activeCategoryId ||
        activeCategoryId === firstCategoryId ||
        post.categoryId === activeCategoryId;
      const matchesQuery =
        !normalizedQuery ||
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.authorName.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategoryId, categories, posts, query]);

  const rows = chunkPairs(filteredPosts);

  return (
    <section
      className="relative z-10 -mt-[min(391px,42vw)] pb-16 pt-14 sm:pb-20 sm:pt-20 lg:-mt-[391px]"
      aria-label="Blog articles"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-7 sm:gap-9">
        <HeroSearchSync onQueryChange={setQuery} />

        <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategoryId(category.id)}
                className={cn(
                  "flex h-[54px] min-w-[7.5rem] flex-1 shrink-0 items-center justify-center rounded-xl px-6 py-4 text-base font-headline leading-[1.35] whitespace-nowrap transition-colors sm:min-w-0",
                  isActive
                    ? "bg-gradient-to-b from-[#1486ff] to-[#76b8ff] text-white"
                    : "border border-[#dfe0e4] bg-white text-[#5b6477]",
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-9">
          {rows.map((row, rowIndex) => (
            <div
              key={`row-${rowIndex}`}
              className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-4"
            >
              {row.map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>
          ))}

          {filteredPosts.length === 0 ? (
            <p className="py-12 text-center text-base text-[#5b6477]">
              No articles match your search.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function HeroSearchSync({
  onQueryChange,
}: {
  onQueryChange: (value: string) => void;
}) {
  useEffect(() => {
    const input = document.getElementById("blog-hero-search");
    if (!(input instanceof HTMLInputElement)) return;

    const onInput = () => onQueryChange(input.value);
    input.addEventListener("input", onInput);
    return () => input.removeEventListener("input", onInput);
  }, [onQueryChange]);

  return null;
}