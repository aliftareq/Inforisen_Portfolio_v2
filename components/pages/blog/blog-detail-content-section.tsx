import { BlogDetailArticle } from "@/components/pages/blog/blog-detail-article";
import { BlogDetailSidebar } from "@/components/pages/blog/blog-detail-sidebar";
import type { BlogArticleDetail } from "@/types/blog/article";

type BlogDetailContentSectionProps = {
  article: BlogArticleDetail;
};

export function BlogDetailContentSection({
  article,
}: BlogDetailContentSectionProps) {
  return (
    <section className="bg-white pt-12 pb-16 sm:pt-20 sm:pb-20">
      <div className="info_container flex w-full min-w-0 flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-[113px]">
        <BlogDetailSidebar article={article} />
        <span
          className="hidden w-px shrink-0 self-stretch border-l border-dashed border-[#dfe0e4] lg:block"
          aria-hidden
        />
        <BlogDetailArticle article={article} />
      </div>
    </section>
  );
}