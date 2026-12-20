import {
  defaultServiceDescription,
  defaultServiceSubItems,
} from "./shared";

export type ServiceDetail = {
  slug: string;
  title: string;
  description: string;
  subItems: readonly string[];
};

const subItems = [...defaultServiceSubItems];

function detail(
  slug: string,
  title: string,
  description = defaultServiceDescription,
): ServiceDetail {
  return { slug, title, description, subItems };
}

/** Slugs referenced in footer, services listing, and home CTAs. */
export const serviceDetails: ServiceDetail[] = [
  detail("ui-ux-design", "UI/UX Design"),
  detail("website-design", "Website Design"),
  detail("saas-design", "SaaS Design"),
  detail("website-development", "Website Development"),
  detail("full-stack-development", "Full Stack Development"),
  detail("mobile-app-design", "Mobile App Design"),
  detail("app-development", "App Development"),
  detail("ai-chatbot", "AI Chatbot"),
  detail("mvp-development", "MVP Development"),
  detail("ai-customer-support", "AI Customer Support"),
  detail("video-editing", "Video Editing"),
  detail("logo-design", "Logo Design"),
  detail("facebook-ads", "Facebook Ads"),
  detail("facebook-marketing", "Facebook Marketing"),
];

const bySlug = new Map(serviceDetails.map((item) => [item.slug, item]));

export function getServiceDetailBySlug(slug: string): ServiceDetail | undefined {
  return bySlug.get(slug);
}

export function getAllServiceSlugs(): string[] {
  return serviceDetails.map((item) => item.slug);
}