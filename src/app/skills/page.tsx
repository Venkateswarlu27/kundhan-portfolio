import type { Metadata } from "next";
import { SkillsPage } from "./SkillsPage";

export const metadata: Metadata = {
  title: "Skills",
  description: "Full technology stack: GCP, Apache Spark, Vertex AI, Gemini, RAG, Airflow, BigQuery.",
};

export default function Skills() {
  return <SkillsPage />;
}
