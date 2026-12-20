import type { BlogArticleDetail } from "@/types/blog/article";

type BlogDetailArticleProps = {
  article: BlogArticleDetail;
};

export function BlogDetailArticle({ article }: BlogDetailArticleProps) {
  return (
    <article
      id="blog-detail-article"
      className="min-w-0 flex-1 max-w-[790px]"
    >
      <div className="flex flex-col gap-7">
        {article.sections.map((section, index) => (
          <div key={section.id} className="flex flex-col gap-7">
            {index > 0 ? (
              <hr className="border-0 border-t border-dashed border-[#414141]" />
            ) : null}
            <section id={section.id} className="scroll-mt-32 flex flex-col gap-8">
              <h2 className="text-xl font-medium leading-[1.5] text-[#202020]">
                {section.heading}
              </h2>
              <div className="flex flex-col gap-6">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="text-base leading-[1.35] text-[#343e56]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.mediaLayout === "split" ? (
                <div className="flex flex-col gap-6 lg:flex-row">
                  <div className="h-[374px] w-full rounded-3xl bg-[#e9e9e9] lg:max-w-[622px]" />
                  <div className="h-[374px] flex-1 rounded-3xl bg-[#e9e9e9]" />
                </div>
              ) : (
                <div className="h-[374px] w-full rounded-3xl bg-[#e9e9e9]" />
              )}
            </section>
          </div>
        ))}
      </div>
    </article>
  );
}