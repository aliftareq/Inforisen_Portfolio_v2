import { blogArticleDetailsBySlug } from "@/data/blog/article-details";
import { blogListingPosts } from "@/data/blog/posts";
import type { BlogArticleDetail } from "@/types/blog/article";
import type { BlogPostPreview } from "@/types/blog/post";

export function getAllBlogSlugs(): string[] {
  return blogListingPosts.map((post) => post.slug);
}

export function getBlogPostPreview(slug: string): BlogPostPreview | undefined {
  return blogListingPosts.find((post) => post.slug === slug);
}

export function getBlogArticleDetail(slug: string): BlogArticleDetail | undefined {
  const preview = getBlogPostPreview(slug);
  const content = blogArticleDetailsBySlug[slug];
  if (!preview || !content) return undefined;

  return {
    ...content,
    slug,
    authorName: preview.authorName,
    publishedAt: preview.publishedAt,
    updatedAt: preview.publishedAt,
    featuredImageSrc: preview.coverSrc,
  };
}

export function getRelatedBlogPosts(slug: string): BlogPostPreview[] {
  return blogListingPosts.filter((post) => post.slug !== slug);
}