import Image from "next/image";

import { LinkTo } from "@/components/shared/link-to";
import { blogData } from "@/data/home/blog";
import type { BlogPostPreview } from "@/types/home/blog";
import { cn } from "@/lib/utils";

type BlogSectionProps = {
  className?: string;
};

function BlogPostCard({ post }: { post: BlogPostPreview }) {
  return (
    <article className="flex w-full min-w-0 max-w-[652px] flex-1 flex-col gap-3">
      <LinkTo
        href={`/blog/${post.slug}`}
        className="relative block h-[302px] w-full overflow-hidden rounded-2xl bg-[#d9d9d9]"
      >
        <Image
          src={post.coverSrc}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 652px"
          className="object-cover object-center"
        />
      </LinkTo>

      <div className="w-full rounded-xl bg-white p-2 shadow-[0px_2px_2px_rgba(30,30,30,0.13)]">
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
              <p className="text-lg leading-[1.3] font-[510] text-black">
                {post.authorName}
              </p>
              <p className="text-sm leading-[1.35] font-[510] text-[#343e56]">
                {post.authorRole}
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-[10px] bg-white px-4 py-2 text-base leading-[1.35] font-[510] whitespace-nowrap text-brand">
            {post.publishedAt}
          </span>
        </div>
      </div>

      <h3 className="text-2xl leading-[1.25] font-[510] text-black">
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

export function BlogSection({ className }: BlogSectionProps) {
  const { header, headline, description, exploreCta, posts, assets } =
    blogData;

  return (
    <section
      className={cn(
        "relative w-full bg-[rgba(245,245,245,0.76)] text-[#222e48]",
        className,
      )}
      aria-labelledby="blog-section-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-12 overflow-x-clip py-[100px] lg:gap-16">
        <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
          <div className="flex w-full min-w-0 flex-wrap items-end justify-between gap-4 border-b border-dashed border-[#c1c4cc] pb-4">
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
                <span className="text-sm leading-[1.35] font-[510] text-[#4f586d]">
                  {header.index}
                </span>
                <span
                  id="blog-section-title"
                  className="text-base leading-[1.35] font-[510] text-brand"
                >
                  {header.title}
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-full min-w-0 flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-10">
            <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-[510] text-black lg:whitespace-nowrap">
              {headline.lineOne}
              <br />
              <span className="font-script text-brand not-italic">
                {headline.accent}
              </span>
            </h2>

            <div className="flex w-full max-w-[556px] flex-col gap-6">
              <p className="text-base leading-[1.35] font-normal text-[#222e48]">
                {description}
              </p>
              <LinkTo
                href={exploreCta.href}
                className="relative inline-grid h-[52px] grid-cols-[max-content_max-content] place-items-start leading-none"
              >
                <span className="relative col-1 row-1 h-[52px] w-[64.628px]">
                  <span className="absolute inset-[-11.54%_-19.68%_-34.62%_-18.57%]">
                    <Image
                      src={assets.ctaArrow}
                      alt=""
                      width={89}
                      height={76}
                      className="block size-full max-w-none"
                    />
                  </span>
                </span>
                <span className="relative col-1 row-1 ml-[51.32px] h-[52px] w-[178.678px]">
                  <span className="absolute top-0 left-[2.68px] h-[52px] w-[176px]">
                    <span className="pointer-events-none absolute inset-[-11.54%_-6.82%_-34.62%_-5.36%]">
                      <Image
                        src={assets.ctaButtonBg}
                        alt=""
                        width={176}
                        height={52}
                        className="block size-full max-w-none"
                      />
                    </span>
                    <span className="absolute top-1/2 left-[calc(50%-48.66px)] -translate-y-1/2 whitespace-nowrap text-base leading-[1.5] font-medium text-white">
                      {exploreCta.label}
                    </span>
                  </span>
                </span>
              </LinkTo>
            </div>
          </div>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
          {posts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}