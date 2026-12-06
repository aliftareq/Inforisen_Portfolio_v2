import type { Metadata } from "next";

import { AboutPage } from "@/components/pages/about/about-page";

export const metadata: Metadata = {
  title: "About Us | Inforisen",
  description:
    "Get to know the people behind Inforisen — creative minds and skilled engineers building smarter digital solutions for real business challenges.",
};

export default function AboutRoutePage() {
  return <AboutPage />;
}