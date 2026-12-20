import type { BlogArticleDetail } from "@/types/blog/article";

const assetBase = "/images/pages/blog";
const detailBase = `${assetBase}/detail`;

const sharedAiSummary: BlogArticleDetail["aiSummary"] = [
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
];

const sharedSidebarCta: BlogArticleDetail["sidebarCta"] = {
  titlePrefix: "Human-Centered ",
  titleAccent: "Solutions.",
  titleSuffix: " Powered by AI.",
  description:
    "We combine human creativity and AI to solve real-world problems with smarter digital solutions.",
  href: "/contact",
  label: "Contact with us",
};

export type BlogArticleDetailContent = Omit<
  BlogArticleDetail,
  "slug" | "authorName" | "publishedAt" | "updatedAt" | "featuredImageSrc"
>;

export const blogArticleDetailsBySlug: Record<
  string,
  BlogArticleDetailContent
> = {
  "shaping-the-future-of-technology": {
    heroTitle: {
      prefix: "Shaping the Future of",
      accentPart: "Technology & Innovation",
    },
    readMinutes: 16,
    tableOfContents: [
      { id: "promote-on-tiktok", label: "How to Promote Products on TikTok" },
      { id: "engage-audience", label: "Engage with Your Audience" },
    ],
    aiSummary: sharedAiSummary,
    sidebarCta: sharedSidebarCta,
    sections: [
      {
        id: "promote-on-tiktok",
        heading: "How to Promote Products on TikTok",
        paragraphs: [
          `TikTok isn't the new kid anymore — it's the main stage. With over 2 billion monthly active users globally, the platform has evolved from a Gen Z playground into the most powerful discovery engine in social media.`,
          `TikTok's average engagement rate of 3.7% dwarfs Instagram's 0.48% and Facebook's 0.15%. For teams managing client portfolios, ignoring TikTok means leaving the highest-engagement real estate on the internet untouched.`,
          `In 2026, TikTok is also a search engine: Gen Z often searches TikTok before Google for reviews and how-to content. If your clients aren't optimizing for TikTok SEO, they're invisible to the platform's most intentional users.`,
        ],
        mediaLayout: "split",
      },
      {
        id: "engage-audience",
        heading: "Engage with Your Audience",
        paragraphs: [
          `Authentic replies outperform polished broadcast content. Pin comments that reflect real customer questions, and turn them into follow-up clips within 48 hours.`,
          `Use series-based storytelling instead of one-off posts. A three-part arc — problem, attempt, outcome — keeps viewers returning and trains the algorithm to push the next installment.`,
          `Measure saves and shares, not just views. Those signals predict purchase intent better than reach for product-led brands on short-form video.`,
        ],
        mediaLayout: "full",
      },
    ],
  },
  "scaling-saas-with-ai-automation": {
    heroTitle: {
      prefix: "Scaling SaaS with",
      accentPart: "Practical AI Automation",
    },
    readMinutes: 12,
    tableOfContents: [
      { id: "automation-priorities", label: "Where Automation Pays Off First" },
      { id: "guardrails", label: "Guardrails for Production AI" },
    ],
    aiSummary: sharedAiSummary,
    sidebarCta: sharedSidebarCta,
    sections: [
      {
        id: "automation-priorities",
        heading: "Where Automation Pays Off First",
        paragraphs: [
          `Start with high-volume, low-risk workflows: onboarding emails, ticket triage, and internal status updates. These flows have clear inputs and measurable time saved.`,
          `Map each automation to a single owner and a rollback path. SaaS teams stall when AI is treated as a black box instead of a feature with an SLA.`,
          `Instrument before you scale. Baseline handle time, error rate, and customer satisfaction so you can prove ROI within one sprint cycle.`,
        ],
        mediaLayout: "split",
      },
      {
        id: "guardrails",
        heading: "Guardrails for Production AI",
        paragraphs: [
          `Human review belongs at the edges: new prompts, new data sources, and any customer-facing reply above a confidence threshold.`,
          `Version prompts like code. Store them in git, review changes, and tie deployments to feature flags so marketing and support stay aligned.`,
          `Log inputs and outputs with redaction rules. Compliance-ready logging is cheaper when designed on day one, not after an incident.`,
        ],
        mediaLayout: "full",
      },
    ],
  },
  "design-systems-that-ship-faster": {
    heroTitle: {
      prefix: "Design Systems That",
      accentPart: "Help Teams Ship Faster",
    },
    readMinutes: 14,
    tableOfContents: [
      { id: "tokens-first", label: "Tokens Before Components" },
      { id: "adoption", label: "Driving Adoption Across Teams" },
    ],
    aiSummary: sharedAiSummary,
    sidebarCta: sharedSidebarCta,
    sections: [
      {
        id: "tokens-first",
        heading: "Tokens Before Components",
        paragraphs: [
          `Color, spacing, and type tokens should land in code before Figma components multiply. Tokens create one source of truth for marketing sites and product UI.`,
          `Name tokens by role, not hex values. \`surface-muted\` survives rebrands; \`gray-200\` does not when palettes shift.`,
          `Pair tokens with lint rules in CI. Block hard-coded values in new PRs so the system compounds instead of decaying.`,
        ],
        mediaLayout: "split",
      },
      {
        id: "adoption",
        heading: "Driving Adoption Across Teams",
        paragraphs: [
          `Ship a thin vertical slice: buttons, inputs, and cards cover most landing pages. Expand only when two squads request the same pattern.`,
          `Document decisions, not just APIs. Short ADRs explain why a component exists, which reduces one-off forks.`,
          `Run monthly office hours with design and engineering. Adoption problems are communication problems more often than tooling problems.`,
        ],
        mediaLayout: "full",
      },
    ],
  },
  "nextjs-performance-playbook": {
    heroTitle: {
      prefix: "A Next.js Performance",
      accentPart: "Playbook for Marketing Sites",
    },
    readMinutes: 11,
    tableOfContents: [
      { id: "core-web-vitals", label: "Core Web Vitals on Content Pages" },
      { id: "images-fonts", label: "Images, Fonts, and Third Parties" },
    ],
    aiSummary: sharedAiSummary,
    sidebarCta: sharedSidebarCta,
    sections: [
      {
        id: "core-web-vitals",
        heading: "Core Web Vitals on Content Pages",
        paragraphs: [
          `Marketing routes should stream static shells early. Prefer server components for hero and copy; hydrate only charts, carousels, and forms.`,
          `Reserve space for media with aspect-ratio boxes to protect CLS. Largest Contentful Paint improves when the browser does not reflow after fonts load.`,
          `Audit JavaScript per route, not per repo total. A 40 KB widget on the homepage matters more than a heavy admin bundle users never see.`,
        ],
        mediaLayout: "split",
      },
      {
        id: "images-fonts",
        heading: "Images, Fonts, and Third Parties",
        paragraphs: [
          `Serve hero images from the CDN with responsive sizes and priority only above the fold. Defer decorative assets.`,
          `Subset fonts to the weights you actually use. Two weights plus italic beats importing an entire family for a portfolio site.`,
          `Load analytics and chat widgets after interaction or idle. Third-party scripts are the silent killer of INP on content-heavy pages.`,
        ],
        mediaLayout: "full",
      },
    ],
  },
  "human-centered-ai-customer-support": {
    heroTitle: {
      prefix: "Human-Centered AI in",
      accentPart: "Customer Support",
    },
    readMinutes: 10,
    tableOfContents: [
      { id: "triage", label: "Smart Triage Without Cold Replies" },
      { id: "handoff", label: "Designing the Human Handoff" },
    ],
    aiSummary: sharedAiSummary,
    sidebarCta: sharedSidebarCta,
    sections: [
      {
        id: "triage",
        heading: "Smart Triage Without Cold Replies",
        paragraphs: [
          `Use AI to classify intent and urgency, not to replace empathy on sensitive tickets. Customers accept automation when it saves time without hiding humans.`,
          `Show the customer what the bot understood. A one-line summary of their issue builds trust and reduces repeat messages.`,
          `Escalate billing, safety, and account-access issues automatically. Confidence scores should bias toward human review, not auto-close.`,
        ],
        mediaLayout: "split",
      },
      {
        id: "handoff",
        heading: "Designing the Human Handoff",
        paragraphs: [
          `Pass context, not transcripts. Agents need order IDs, plan tier, and last error code — not a wall of chat text.`,
          `Set expectations on wait time when transferring. A specific window beats vague “someone will be with you shortly.”`,
          `Close the loop with satisfaction surveys only after resolution. Mid-handoff surveys measure frustration, not quality.`,
        ],
        mediaLayout: "full",
      },
    ],
  },
  "mvp-launch-checklist-2026": {
    heroTitle: {
      prefix: "The MVP Launch",
      accentPart: "Checklist for 2026",
    },
    readMinutes: 9,
    tableOfContents: [
      { id: "scope", label: "Scope the Smallest Valuable Release" },
      { id: "launch-ops", label: "Launch Ops You Cannot Skip" },
    ],
    aiSummary: sharedAiSummary,
    sidebarCta: sharedSidebarCta,
    sections: [
      {
        id: "scope",
        heading: "Scope the Smallest Valuable Release",
        paragraphs: [
          `Write a one-sentence job-to-be-done. If a feature does not serve that sentence, it waits for v2.`,
          `Ship onboarding before dashboards. Users who cannot reach value in five minutes will not wait for your roadmap deck.`,
          `Pick one north-star metric and three guardrails. Vanity signups are noise if activation stays flat.`,
        ],
        mediaLayout: "split",
      },
      {
        id: "launch-ops",
        heading: "Launch Ops You Cannot Skip",
        paragraphs: [
          `Status page, error monitoring, and a rollback plan belong in the same checklist as DNS and SSL.`,
          `Prepare support macros for the top ten questions you expect on day one. Your future self will thank you at 11 p.m.`,
          `Schedule a post-launch review at 72 hours. Fix leaks fast while traffic is still small enough to learn safely.`,
        ],
        mediaLayout: "full",
      },
    ],
  },
  "mobile-first-portfolio-strategy": {
    heroTitle: {
      prefix: "Mobile-First Portfolio",
      accentPart: "Strategy for Service Brands",
    },
    readMinutes: 8,
    tableOfContents: [
      { id: "structure", label: "Structure Content for Small Screens" },
      { id: "proof", label: "Show Proof Without Overwhelming" },
    ],
    aiSummary: sharedAiSummary,
    sidebarCta: sharedSidebarCta,
    sections: [
      {
        id: "structure",
        heading: "Structure Content for Small Screens",
        paragraphs: [
          `Lead with outcomes, not service laundry lists. Mobile visitors scan headings; burying the value prop below fold kills inquiries.`,
          `Stack social proof near CTAs. A logo strip or short testimonial above the contact button lifts conversion on service sites.`,
          `Keep navigation shallow. Three primary links plus a prominent “Start a project” beats mega-menus on a phone.`,
        ],
        mediaLayout: "split",
      },
      {
        id: "proof",
        heading: "Show Proof Without Overwhelming",
        paragraphs: [
          `Use case studies as cards with one metric each — time saved, revenue lift, or tickets deflected — instead of long PDFs.`,
          `Video reels belong in the hero only when they load fast and include captions. Silent autoplay helps retention in feed-style layouts.`,
          `Localize examples when you serve multiple regions. A visitor should recognize their industry in the first scroll.`,
        ],
        mediaLayout: "full",
      },
    ],
  },
  "measuring-product-market-fit": {
    heroTitle: {
      prefix: "Measuring Product-Market Fit",
      accentPart: "Beyond Vanity Metrics",
    },
    readMinutes: 13,
    tableOfContents: [
      { id: "signals", label: "Signals That Actually Matter" },
      { id: "interviews", label: "Pair Data with Customer Interviews" },
    ],
    aiSummary: sharedAiSummary,
    sidebarCta: sharedSidebarCta,
    sections: [
      {
        id: "signals",
        heading: "Signals That Actually Matter",
        paragraphs: [
          `Retention curves tell the truth faster than top-of-funnel traffic. Flattening week-four retention is a stronger PMF signal than press coverage.`,
          `Track habit formation: weekly active use, feature breadth, and unprompted referrals. Downloads alone are not traction.`,
          `Segment by ICP, not aggregate. A niche that loves you at 40% retention beats a broad market at 8%.`,
        ],
        mediaLayout: "split",
      },
      {
        id: "interviews",
        heading: "Pair Data with Customer Interviews",
        paragraphs: [
          `Ask what customers would do if your product disappeared. Substitutes reveal how unique your value really is.`,
          `Record objections from lost deals. Patterns in “why not” beat celebrating wins that cannot repeat.`,
          `Revisit interviews quarterly. PMF erodes when roadmaps chase outliers instead of core users.`,
        ],
        mediaLayout: "full",
      },
    ],
  },
  "secure-api-design-basics": {
    heroTitle: {
      prefix: "Secure API Design",
      accentPart: "Basics for Growing Products",
    },
    readMinutes: 15,
    tableOfContents: [
      { id: "auth", label: "Authentication and Authorization" },
      { id: "data", label: "Data Exposure and Rate Limits" },
    ],
    aiSummary: sharedAiSummary,
    sidebarCta: sharedSidebarCta,
    sections: [
      {
        id: "auth",
        heading: "Authentication and Authorization",
        paragraphs: [
          `Separate authn from authz. Tokens prove identity; scopes prove permission. Mixing them leads to over-powered keys in mobile apps.`,
          `Rotate secrets with dual-read windows. Hard cutovers break partners at the worst time — launch week.`,
          `Default deny on new endpoints. Explicit allow lists per client ID keep staging keys from reaching production data.`,
        ],
        mediaLayout: "split",
      },
      {
        id: "data",
        heading: "Data Exposure and Rate Limits",
        paragraphs: [
          `Return stable error shapes without leaking stack traces. Clients integrate faster; attackers learn less.`,
          `Rate limit by identity and IP. Burst allowances prevent scrapers from flattening your database during traffic spikes.`,
          `Audit fields that should never leave the server. PII in debug JSON is the most common regression in fast-moving APIs.`,
        ],
        mediaLayout: "full",
      },
    ],
  },
  "content-strategy-for-b2b-saas": {
    heroTitle: {
      prefix: "Content Strategy That Converts",
      accentPart: "for B2B SaaS",
    },
    readMinutes: 12,
    tableOfContents: [
      { id: "funnel", label: "Map Content to the Buying Funnel" },
      { id: "distribution", label: "Distribution Beats Production Volume" },
    ],
    aiSummary: sharedAiSummary,
    sidebarCta: sharedSidebarCta,
    sections: [
      {
        id: "funnel",
        heading: "Map Content to the Buying Funnel",
        paragraphs: [
          `Awareness pieces answer industry questions; consideration pieces compare approaches; decision pieces show implementation detail.`,
          `One flagship guide per quarter beats twelve thin blogs. Depth earns backlinks and sales conversations.`,
          `Align CTAs with stage. Gated ebooks for awareness; interactive demos for consideration; talk-to-sales only when intent is clear.`,
        ],
        mediaLayout: "split",
      },
      {
        id: "distribution",
        heading: "Distribution Beats Production Volume",
        paragraphs: [
          `Repurpose long-form into threads, slides, and short video. Most B2B buyers discover you outside your domain.`,
          `Partner newsletters and podcasts reach audiences you cannot SEO into quickly. Borrow trust instead of only building it.`,
          `Measure pipeline influenced, not pageviews alone. Attribution is messy; sales feedback closes the loop.`,
        ],
        mediaLayout: "full",
      },
    ],
  },
};