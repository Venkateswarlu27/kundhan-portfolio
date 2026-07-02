import type { Metadata } from "next";
import { ProjectsPage } from "./ProjectsPage";

export const metadata: Metadata = {
  title: "Projects",
  description: "Production data platforms and GenAI systems built at Sabre, TransUnion, and Accenture.",
};

export default function Projects() {
  return <ProjectsPage />;
}
