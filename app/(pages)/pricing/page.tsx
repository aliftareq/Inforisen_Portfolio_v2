import type { Metadata } from "next";

import { PricingPage } from "./_components/pricing-page";

export const metadata: Metadata = {
  title: "Pricing | Inforisen",
  description:
    "Transparent, flexible pricing for software development, SaaS, AI solutions, and design — scoped to your goals with milestone-based delivery.",
};

export default function PricingRoutePage() {
  return <PricingPage />;
}