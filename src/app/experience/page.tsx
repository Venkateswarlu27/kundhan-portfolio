import type { Metadata } from "next";
import { ExperiencePage } from "./ExperiencePage";

export const metadata: Metadata = {
  title: "Experience",
  description: "5 years of data engineering across Sabre, TransUnion, and Accenture.",
};

export default function Experience() {
  return <ExperiencePage />;
}
