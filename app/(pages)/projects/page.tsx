import type { Metadata } from "next";

import { ProjectsPage } from "@/components/pages/projects/projects-page";

export const metadata: Metadata = {
  title: "Projects | Inforisen",
  description:
    "Explore our latest projects and creative work — innovative software, SaaS platforms, and AI-powered solutions that make a real impact.",
};

export default function ProjectsRoutePage() {
  return <ProjectsPage />;
}