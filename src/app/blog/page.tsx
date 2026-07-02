import type { Metadata } from "next";
import { BlogPage } from "./BlogPage";

export const metadata: Metadata = {
  title: "Blog",
  description: "Engineering deep-dives on data infrastructure, GCP, Generative AI, and real-world systems.",
};

export default function Blog() {
  return <BlogPage />;
}
