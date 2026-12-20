import { resolveAiSummaryText } from "@/lib/blog/article-ai-summary";
import type { BlogArticleDetail } from "@/types/blog/article";

function buildPrompt(article: BlogArticleDetail, providerId: string): string {
  const summary = resolveAiSummaryText(article, providerId);
  const pageUrl =
    typeof window !== "undefined" ? window.location.href : `/blog/${article.slug}`;

  return [
    "Please summarize this blog article for me.",
    "",
    summary,
    "",
    `Source: ${pageUrl}`,
  ].join("\n");
}

function providerUrl(providerId: string, prompt: string): string {
  const encoded = encodeURIComponent(prompt);

  switch (providerId) {
    case "claude":
      return `https://claude.ai/new?q=${encoded}`;
    case "gemeni":
      return `https://gemini.google.com/app?q=${encoded}`;
    case "chatgpt":
    default:
      return `https://chatgpt.com/?q=${encoded}`;
  }
}

/** Opens the provider in a new tab (sync — call directly from a click handler). */
export function openBlogAiSummary(
  article: BlogArticleDetail,
  providerId: string,
): void {
  const prompt = buildPrompt(article, providerId);
  const url = providerUrl(providerId, prompt);

  window.open(url, "_blank", "noopener,noreferrer");

  void navigator.clipboard.writeText(prompt).catch(() => {
    // Provider tab still opens with ?q= when supported.
  });
}