import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceDetailPage } from "@/app/(pages)/services/_components/service-detail-page";
import {
  getAllServiceSlugs,
  getServiceDetailBySlug,
} from "@/data/services/details";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceDetailBySlug(slug);
  if (!service) {
    return { title: "Service not found | Inforisen" };
  }
  return {
    title: `${service.title} | Inforisen`,
    description: service.description,
  };
}

export default async function ServiceDetailRoutePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceDetailBySlug(slug);
  if (!service) {
    notFound();
  }
  return <ServiceDetailPage service={service} />;
}