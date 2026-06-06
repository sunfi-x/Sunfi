import ProjectsContainer from "@/components/projects/ProjectsContainer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Khondoker Sazzad Sunfi",
  description: "A premium showcase of Machine Learning systems, AI models, and data pipelines built to solve complex engineering challenges.",
};

export default function ProjectsPage() {
  return <ProjectsContainer />;
}
