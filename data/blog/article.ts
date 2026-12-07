import type { BlogArticleDetail } from "@/types/blog/article";

const assetBase = "/images/pages/blog";
const detailBase = `${assetBase}/detail`;

const tiktokLead = `TikTok isn't the new kid anymore — it's the main stage. With over 2 billion monthly active users globally and 153 million in the US alone, the platform has evolved from a Gen Z playground into the most powerful discovery engine in social media. The era of passive consumption is over; users arrive with intention, search with curiosity, and leave with purchases.`;

const tiktokStats = `The numbers tell a decisive story. TikTok's average engagement rate of 3.7% dwarfs Instagram's 0.48% and Facebook's 0.15%. That's not a slight advantage — it's a different league entirely. For SMM professionals managing client portfolios, ignoring TikTok means leaving the highest-engagement real estate on the internet untouched.`;

const tiktokSearch = `But here's the shift that matters most for 2026: TikTok is now a search engine. 67% of Gen Z users search TikTok before Google for product reviews, restaurant recommendations, and how-to content. TikTok search queries have grown 174% year-over-year. If your clients aren't optimizing for TikTok SEO, they're invisible to the platform's most intentional users.`;

const sectionParagraphs = [tiktokLead, tiktokStats, tiktokSearch];

export const blogArticleDetail: BlogArticleDetail = {
  slug: "shaping-the-future-of-technology",
  heroTitle: {
    prefix: "Discover What's Next on",
    accentPart: "Our Tech Blog",
  },
  authorName: "Seam Rahman",
  publishedAt: "05 March, 2026",
  updatedAt: "05 March, 2026",
  readMinutes: 16,
  featuredImageSrc: `${assetBase}/cover.png`,
  tableOfContents: [
    { id: "promote-on-tiktok", label: "How to Promote Products on TikTok" },
    { id: "engage-audience-1", label: "Engage with Your Audience" },
    { id: "engage-audience-2", label: "Engage with Your Audience" },
    { id: "engage-audience-3", label: "Engage with Your Audience" },
    { id: "engage-audience-4", label: "Engage with Your Audience" },
    { id: "engage-audience-5", label: "Engage with Your Audience" },
    { id: "engage-audience-6", label: "Engage with Your Audience" },
    { id: "engage-audience-7", label: "Engage with Your Audience" },
  ],
  aiSummary: [
    {
      id: "chatgpt",
      label: "Chatgpt",
      iconSrc: `${detailBase}/summary-thorough.png`,
      active: true,
    },
    {
      id: "claude",
      label: "Claude",
      iconSrc: `${detailBase}/summary-creative.png`,
    },
    {
      id: "gemeni",
      label: "Gemeni",
      iconSrc: `${detailBase}/summary-concise.png`,
    },
  ],
  sidebarCta: {
    titlePrefix: "Human-Centered ",
    titleAccent: "Solutions.",
    titleSuffix: " Powered by AI.",
    description:
      "We combine human creativity and AI to solve real-world problems with smarter digital solutions.",
    href: "/contact",
    label: "Contact with us",
  },
  sections: [
    {
      id: "promote-on-tiktok",
      heading: "How to Promote Products on TikTok",
      paragraphs: sectionParagraphs,
      mediaLayout: "split",
    },
    {
      id: "engage-audience",
      heading: "Engage with Your Audience",
      paragraphs: sectionParagraphs,
      mediaLayout: "full",
    },
  ],
};