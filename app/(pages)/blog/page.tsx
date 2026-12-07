import type { Metadata } from "next";

import { BlogPage } from "@/components/pages/blog/blog-page";

export const metadata: Metadata = {
  title: "Blog | Inforisen",
  description:
    "Discover insights, trends, and expert perspectives on software development, AI, SaaS, and digital innovation from the Inforisen team.",
};

export default function BlogRoutePage() {
  return <BlogPage />;
}