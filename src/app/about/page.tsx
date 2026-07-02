import type { Metadata } from "next";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Senior Data Science Engineer with 5 years building large-scale data platforms and GenAI systems on GCP.",
};

export default function AboutPage() {
  return <AboutContent />;
}
