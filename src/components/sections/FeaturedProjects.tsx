"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";

export function FeaturedProjects() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-xs font-mono text-primary mb-2">{"// selected work"}</p>
            <h2 className="text-3xl sm:text-4xl font-bold">Featured Projects</h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              Production systems handling millions of events daily — from airline
              data platforms to GenAI chatbots.
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden sm:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            All projects <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Project cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={`/projects/${project.slug}`} className="group block h-full">
                <div className="h-full rounded-xl border border-border bg-card p-6 flex flex-col transition-all duration-300 hover:border-primary/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                  {/* Project image thumbnail */}
                  <div className="w-12 h-12 rounded-xl border border-border bg-secondary/40 flex items-center justify-center mb-4 overflow-hidden shrink-0">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={48}
                      height={48}
                      className="object-contain p-1"
                    />
                  </div>

                  {/* Company + period */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs text-muted-foreground font-mono">
                      {project.company}
                    </span>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span className="text-xs text-muted-foreground">
                      {project.period}
                    </span>
                    {project.status === "production" && (
                      <span className="ml-auto flex items-center gap-1 text-xs text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors leading-tight">
                    {project.title}
                  </h3>

                  {/* Tagline */}
                  <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">
                    {project.tagline}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {project.metrics.slice(0, 2).map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg bg-secondary/50 px-3 py-2"
                      >
                        <div className="text-sm font-semibold text-foreground font-mono">
                          {m.value}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                    {project.tags.length > 4 && (
                      <Badge variant="outline">+{project.tags.length - 4}</Badge>
                    )}
                  </div>

                  {/* Arrow */}
                  <div className="mt-4 flex items-center gap-1 text-xs text-muted-foreground group-hover:text-primary transition-colors">
                    View case study <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile all projects link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="sm:hidden mt-6 text-center"
        >
          <Link
            href="/projects"
            className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
          >
            View all projects <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
