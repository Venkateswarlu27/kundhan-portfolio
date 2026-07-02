"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const floatingWords = [
  "BigQuery", "Dataflow", "RAG", "Vertex AI", "PySpark",
  "Airflow", "Pub/Sub", "Gemini", "GCP", "Medallion",
];

export function ContactCTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-accent/5 overflow-hidden p-10 sm:p-16 text-center"
        >
          {/* Background glow blobs */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          {/* Floating tech keywords */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
            {floatingWords.map((word, i) => (
              <motion.span
                key={word}
                className="absolute font-mono text-xs text-primary/8 whitespace-nowrap"
                style={{
                  left: `${8 + (i * 9) % 84}%`,
                  top: `${10 + (i * 17) % 80}%`,
                }}
                animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: 4 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.4,
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>

          <div className="relative">
            <p className="text-xs font-mono text-primary mb-4">// let&apos;s talk</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Building something ambitious?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
              I&apos;m open to senior Data Engineering, AI/ML Engineering, and Staff
              Engineer roles at Google, Databricks, Snowflake, Uber, Microsoft, and
              high-growth startups.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">
                  <Mail className="w-4 h-4" />
                  Get in Touch
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/projects">
                  View My Work
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
