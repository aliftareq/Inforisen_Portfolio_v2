import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogDetailPage } from "@/components/pages/blog/blog-detail-page";
import {
  getAllBlogSlugs,
  getBlogArticleDetail,
  getBlogPostPreview,
  getRelatedBlogPosts,
} from "@/lib/blog/posts";

type BlogDetailRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const preview = getBlogPostPreview(slug);
  if (!preview) {
    return { title: "Blog | Inforisen" };
  }

  return {
    title: `${preview.title} | Inforisen Blog`,
    description: preview.title,
  };
}

export default async function BlogDetailRoutePage({
  params,
}: BlogDetailRouteProps) {
  const { slug } = await params;
  const article = getBlogArticleDetail(slug);
  if (!article) notFound();

  const relatedPosts = getRelatedBlogPosts(slug);

  return <BlogDetailPage article={article} relatedPosts={relatedPosts} />;
}