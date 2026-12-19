import { BlogDetailContentSection } from "@/components/pages/blog/blog-detail-content-section";
import { BlogDetailHeroSection } from "@/components/pages/blog/blog-detail-hero-section";
import { BlogRelatedSection } from "@/components/pages/blog/blog-related-section";
import { AiAvatarSection } from "@/components/shared/ai-avatar-section";
import { Navbar } from "@/components/shared/navbar";
import { floatingNavbarChromeClassName } from "@/lib/floating-navbar-chrome";
import type { BlogArticleDetail } from "@/types/blog/article";
import type { BlogPostPreview } from "@/types/blog/post";

type BlogDetailPageProps = {
  article: BlogArticleDetail;
  relatedPosts: BlogPostPreview[];
};

export function BlogDetailPage({ article, relatedPosts }: BlogDetailPageProps) {
  return (
    <div className="grid flex-1 grid-cols-1">
      <div className="col-start-1 row-start-1 flex flex-col bg-white">
        <BlogDetailHeroSection article={article} />
        <BlogDetailContentSection article={article} />
        <BlogRelatedSection posts={relatedPosts} />
        <AiAvatarSection />
      </div>
      <Navbar floating className={floatingNavbarChromeClassName} />
    </div>
  );
}