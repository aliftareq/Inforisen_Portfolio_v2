import Image from "next/image";

import { BlogPostCard } from "@/components/shared/blog-post-card";
import { LinkTo } from "@/components/shared/link-to";
import {
  SectionMetaRow,
  SectionScrollProvider,
} from "@/components/shared/section-scroll-meta";
import { blogData } from "@/data/home/blog";
import { cn } from "@/lib/utils";

type BlogSectionProps = {
  className?: string;
};

export function BlogSection({ className }: BlogSectionProps) {
  const { header, headline, description, exploreCta, posts, assets } =
    blogData;

  return (
    <SectionScrollProvider
      className={cn(
        "relative w-full bg-[rgba(245,245,245,0.76)] text-[#222e48]",
        className,
      )}
      aria-labelledby="blog-section-title"
    >
      <div className="info_container flex w-full min-w-0 flex-col gap-12 overflow-x-clip py-[100px] lg:gap-16">
        <div className="flex w-full min-w-0 flex-col gap-8 lg:gap-[34px]">
          <SectionMetaRow
            header={header}
            sectionLineSrc={assets.sectionLine}
            titleId="blog-section-title"
          />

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
            <div key={post.id} className="w-full min-w-0 max-w-[652px] flex-1">
              <BlogPostCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </SectionScrollProvider>
  );
}