import { blogArticleDetail } from "@/data/blog/article";
import { blogListingPosts } from "@/data/blog/posts";
import type { BlogArticleDetail } from "@/types/blog/article";
import type { BlogPostPreview } from "@/types/blog/post";

export function getAllBlogSlugs(): string[] {
  return blogListingPosts.map((post) => post.slug);
}

export function getBlogPostPreview(slug: string): BlogPostPreview | undefined {
  return blogListingPosts.find((post) => post.slug === slug);
}

/** Article body is shared mock content for all listing slugs until CMS wiring. */
export function getBlogArticleDetail(slug: string): BlogArticleDetail | undefined {
  if (!getBlogPostPreview(slug)) return undefined;
  return { ...blogArticleDetail, slug };
}

export function getRelatedBlogPosts(slug: string): BlogPostPreview[] {
  return blogListingPosts.filter((post) => post.slug !== slug);
}