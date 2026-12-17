import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import type { BlogPostPreview } from "@/types/blog/post";

export function BlogPostCard({ post }: { post: BlogPostPreview }) {
  return (
    <article className="flex w-full min-w-0 flex-col gap-3">
      <LinkTo
        href={`/blog/${post.slug}`}
        className="relative block aspect-[652/302] w-full overflow-hidden rounded-2xl bg-[#d9d9d9] sm:h-[302px] sm:aspect-auto"
      >
        <Image
          src={post.coverSrc}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 652px"
          className="object-cover object-center"
        />
      </LinkTo>

      <div className="w-full rounded-xl bg-white p-2 shadow-[0px_2px_4px_rgba(30,30,30,0.13)]">
        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="relative size-[49px] shrink-0 overflow-hidden rounded-lg bg-[#f0f0f0]">
              <span className="absolute top-[2px] left-[7px] h-12 w-9 overflow-hidden">
                <Image
                  src={post.authorAvatarSrc}
                  alt=""
                  width={36}
                  height={48}
                  className="absolute -top-[2.9%] left-0 h-[102.9%] w-full max-w-none object-cover"
                />
              </span>
            </span>
            <div className="flex min-w-0 flex-col gap-1">
              <p className="text-lg leading-[1.3] font-headline text-black">
                {post.authorName}
              </p>
              <p className="text-sm leading-[1.35] font-headline text-[#343e56]">
                {post.authorRole}
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-[10px] bg-white px-4 py-2 text-base leading-[1.35] font-headline whitespace-nowrap text-[#1687ff]">
            {post.publishedAt}
          </span>
        </div>
      </div>

      <h3 className="text-2xl leading-[1.25] font-headline text-black">
        <LinkTo
          href={`/blog/${post.slug}`}
          className="hover:text-brand transition-colors"
        >
          {post.title}
        </LinkTo>
      </h3>
    </article>
  );
}