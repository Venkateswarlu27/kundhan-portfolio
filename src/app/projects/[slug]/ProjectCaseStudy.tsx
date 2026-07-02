"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, ChevronRight } from "lucide-react";
import { Project } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projectScreenshots: Record<string, string> = {
  travis: "/projects/travis-screenshot.png",
};

interface Props {
  project: Project;
}

export function ProjectCaseStudy({ project }: Props) {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Button asChild variant="ghost" size="sm">
            <Link href="/projects">
              <ArrowLeft className="w-4 h-4" /> All Projects
            </Link>
          </Button>
        </motion.div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl border border-border bg-secondary/40 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
              <Image
                src={project.image}
                alt={project.title}
                width={56}
                height={56}
                className="object-contain p-1"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-muted-foreground font-mono">
                  {project.company}
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-sm text-muted-foreground">
                  {project.period}
                </span>
                {project.status === "production" && (
                  <span className="flex items-center gap-1 text-xs text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live in Production
                  </span>
                )}
                {project.status === "in-development" && (
                  <span className="flex items-center gap-1 text-xs text-amber-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    In Development
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold">{project.title}</h1>
            </div>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </motion.div>

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12"
        >
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-border bg-card p-4 text-center"
            >
              <div className="text-xl font-bold font-mono text-foreground mb-1">
                {m.value}
              </div>
              <div className="text-xs text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="space-y-10">
          {/* Problem */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <span className="text-primary font-mono text-sm">01.</span>
              The Problem
            </h2>
            <div className="rounded-xl border border-border bg-card/50 p-6">
              <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
            </div>
          </motion.section>

          {/* Solution */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <span className="text-primary font-mono text-sm">02.</span>
              The Solution
            </h2>
            <div className="rounded-xl border border-border bg-card/50 p-6">
              <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
            </div>
          </motion.section>

          {/* Architecture */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <span className="text-primary font-mono text-sm">03.</span>
              Architecture & Pipeline
            </h2>
            <div className="rounded-xl border border-border bg-card/50 p-6">
              <ol className="space-y-3">
                {project.architecture.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-mono text-primary shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.section>

          {/* Tech Stack */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <span className="text-primary font-mono text-sm">04.</span>
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg border border-border bg-card text-sm font-mono text-muted-foreground hover:border-primary/30 hover:text-foreground transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.section>

          {/* Impact */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
              <span className="text-primary font-mono text-sm">05.</span>
              Impact & Outcomes
            </h2>
            <div className="rounded-xl border border-border bg-card/50 p-6 space-y-3">
              {project.impact.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Live screenshot — only for projects that have one */}
          {projectScreenshots[project.slug] && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                <span className="text-primary font-mono text-sm">06.</span>
                Live in Production
              </h2>
              <div className="rounded-xl border border-border overflow-hidden shadow-lg">
                <div className="flex items-center gap-1.5 px-4 py-2.5 bg-secondary border-b border-border">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-3 text-xs text-muted-foreground font-mono">
                    virginaustralia.com — AI Trip Planner (Travis)
                  </span>
                </div>
                <div className="relative w-full aspect-video">
                  <Image
                    src={projectScreenshots[project.slug]}
                    alt="Travis live in production on Virgin Australia"
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                The Travis AI Trip Planner live on Virgin Australia&apos;s website — powered by the conversation analytics pipeline built at Sabre.
              </p>
            </motion.section>
          )}
        </div>

        {/* Next project */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <Button asChild variant="outline">
            <Link href="/projects">
              <ArrowLeft className="w-4 h-4" /> All Projects
            </Link>
          </Button>
          <Button asChild>
            <Link href="/contact">
              Discuss this work <ChevronRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
