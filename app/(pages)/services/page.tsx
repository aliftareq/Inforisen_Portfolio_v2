import type { Metadata } from "next";

import { ServicesPage } from "@/components/pages/services/services-page";

export const metadata: Metadata = {
  title: "Services | Inforisen",
  description:
    "From custom software and SaaS development to AI solutions and UI/UX design, we build innovative digital experiences that help businesses grow and succeed.",
};

export default function ServicesRoutePage() {
  return <ServicesPage />;
}