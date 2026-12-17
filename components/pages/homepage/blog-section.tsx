import Image from "next/image";
import { HeadingScriptAccent } from "@/components/shared/heading-script-accent";

import { BlogPostCard } from "@/components/shared/blog-post-card";
import { SplitCtaButton } from "@/components/shared/split-cta-button";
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
            <h2 className="text-[clamp(2.25rem,5vw,58px)] leading-[1.1] font-headline text-black lg:whitespace-nowrap">
              {headline.lineOne}
              <br />
              <HeadingScriptAccent>
                {headline.accent}
              </HeadingScriptAccent>
            </h2>

            <div className="flex w-full max-w-[556px] flex-col gap-6">
              <p className="text-base leading-[1.35] font-normal text-[#222e48]">
                {description}
              </p>
              <SplitCtaButton href={exploreCta.href} label={exploreCta.label} />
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