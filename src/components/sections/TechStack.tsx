"use client";

import { motion } from "framer-motion";

const techItems = [
  "GCP", "BigQuery", "Pub/Sub", "Dataflow", "Cloud Composer",
  "Vertex AI", "Gemini 2.5", "Dialogflow CX", "Apache Spark",
  "PySpark", "Apache Beam", "Apache Airflow", "Terraform",
  "Looker", "AWS Lambda", "OpenSearch", "Python", "SQL",
  "RAG", "Vector Search", "Protobuf", "Avro", "GKE",
];

export function TechStack() {
  const half = Math.ceil(techItems.length / 2);
  const row1 = techItems.slice(0, half);
  const row2 = techItems.slice(half);

  return (
    <section className="py-16 overflow-hidden border-y border-border/50 bg-secondary/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs font-mono text-muted-foreground text-center uppercase tracking-widest"
        >
          Core technology stack
        </motion.p>
      </div>

      {/* Scrolling rows with fade edge masks */}
      <div className="space-y-3 fade-edge-mask overflow-hidden">
        <div className="marquee-track marquee-forward">
          {[...row1, ...row1].map((tech, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-lg border border-border bg-card text-sm text-muted-foreground font-mono whitespace-nowrap hover:border-primary/40 hover:text-foreground transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="marquee-track marquee-reverse">
          {[...row2, ...row2].map((tech, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-lg border border-border bg-card text-sm text-muted-foreground font-mono whitespace-nowrap hover:border-primary/40 hover:text-foreground transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
