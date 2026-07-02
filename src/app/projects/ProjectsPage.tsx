"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";

const statusLabel = {
  production: { label: "Live", color: "text-emerald-400" },
  "in-development": { label: "In Dev", color: "text-amber-400" },
  completed: { label: "Completed", color: "text-muted-foreground" },
};

const categoryStyle: Record<string, string> = {
  "Data Platform":     "bg-blue-50   text-blue-700   border-blue-200",
  "AI · Analytics":   "bg-purple-50 text-purple-700 border-purple-200",
  "GenAI · RAG":      "bg-violet-50 text-violet-700 border-violet-200",
  "Multi-Agent AI":   "bg-orange-50 text-orange-700 border-orange-200",
  "Serverless · AWS": "bg-yellow-50 text-yellow-700 border-yellow-200",
  "Data Engineering": "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export function ProjectsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="text-xs font-mono text-primary mb-2">{"// case studies"}</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Projects</h1>
          <p className="text-muted-foreground max-w-xl leading-relaxed">
            Each project below is a production system — real scale, real problems, real
            engineering decisions. Click any card to read the full case study.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const status = statusLabel[project.status];
            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block h-full"
                >
                  <div className="h-full rounded-xl border border-border bg-card overflow-hidden transition-all duration-300 hover:border-primary/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/5 flex flex-col">
                    {/* Project image banner */}
                    <div className="relative w-full h-44 bg-secondary/40 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-contain p-4"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      {/* Status badge overlaid on image */}
                      <div className="absolute top-3 right-3 flex items-center gap-1.5 text-xs bg-background/90 backdrop-blur-sm border border-border rounded-full px-2.5 py-1">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            project.status === "production"
                              ? "bg-emerald-400 animate-pulse"
                              : project.status === "in-development"
                              ? "bg-amber-400"
                              : "bg-muted-foreground"
                          }`}
                        />
                        <span className={status.color}>{status.label}</span>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">

                      {/* Meta */}
                      <div className="text-xs text-muted-foreground mb-2 font-mono">
                        {project.company} · {project.period}
                      </div>

                      {/* Category label */}
                      <div className="mb-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            categoryStyle[project.category] ??
                            "bg-secondary text-muted-foreground border-border"
                          }`}
                        >
                          {project.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h2 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors leading-tight">
                        {project.title}
                      </h2>

                      {/* Tagline */}
                      <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">
                        {project.tagline}
                      </p>

                      {/* Metrics */}
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {project.metrics.slice(0, 2).map((m) => (
                          <div
                            key={m.label}
                            className="rounded-lg bg-secondary/60 px-3 py-2"
                          >
                            <div className="text-sm font-semibold font-mono">
                              {m.value}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tags.slice(0, 5).map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                        {project.tags.length > 5 && (
                          <Badge variant="outline">+{project.tags.length - 5}</Badge>
                        )}
                      </div>

                      {/* CTA */}
                      <div className="flex items-center gap-1 text-xs text-muted-foreground group-hover:text-primary transition-colors">
                        Read case study{" "}
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
