import type { BlogPostPreview } from "@/types/blog/post";

const assetBase = "/images/pages/blog";

const defaultCategoryId = "category-1";

export const blogPostTemplate = {
  title: "Shaping the Future of Technology & Digital Innovation",
  authorName: "Seam Rahman",
  authorRole: "Author",
  publishedAt: "December 24, 2026",
  coverSrc: `${assetBase}/cover.png`,
  authorAvatarSrc: `${assetBase}/author-avatar.png`,
  categoryId: defaultCategoryId,
} satisfies Omit<BlogPostPreview, "id" | "slug">;

function buildPost(index: number): BlogPostPreview {
  const n = index + 1;
  return {
    id: `tech-innovation-${n}`,
    slug:
      n === 1
        ? "shaping-the-future-of-technology"
        : `shaping-the-future-of-technology-${n}`,
    ...blogPostTemplate,
    categoryId: `category-${(index % 9) + 1}`,
  };
}

/** Full listing grid on `/blog` (Figma: 5 rows × 2 cards). */
export const blogListingPosts: BlogPostPreview[] = Array.from(
  { length: 10 },
  (_, index) => buildPost(index),
);

/** Teaser pair on the home page blog section. */
export const homeBlogPostPreviews = blogListingPosts.slice(0, 2);