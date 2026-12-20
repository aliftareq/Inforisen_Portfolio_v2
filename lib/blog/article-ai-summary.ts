import type { BlogArticleDetail } from "@/types/blog/article";

function articleBodyText(article: BlogArticleDetail): string {
  return article.sections.flatMap((section) => section.paragraphs).join(" ");
}

function firstSentence(text: string): string {
  const match = text.match(/^[\s\S]*?[.!?](?:\s|$)/);
  return (match?.[0] ?? text).trim();
}

/** Static override on option.summary, else derived from article body per provider. */
export function resolveAiSummaryText(
  article: BlogArticleDetail,
  providerId: string,
): string {
  const option = article.aiSummary.find((item) => item.id === providerId);
  if (option?.summary?.trim()) {
    return option.summary.trim();
  }

  const paragraphs = article.sections.flatMap((section) => section.paragraphs);
  const joined = articleBodyText(article);
  const primaryHeading = article.sections[0]?.heading ?? "This article";

  switch (providerId) {
    case "chatgpt":
      return `${primaryHeading} — ${joined}`;

    case "claude":
      return joined;

    case "gemeni":
      return paragraphs
        .slice(0, 3)
        .map((paragraph) => `• ${firstSentence(paragraph)}`)
        .join("\n");

    default:
      return joined.length > 420
        ? `${joined.slice(0, 417).trim()}…`
        : joined;
  }
}