"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { experiences } from "@/data/experience";
import { Badge } from "@/components/ui/badge";

const companyLogos: Record<string, string> = {
  "Sabre Travel Technologies": "/companies/sabre.png",
  "TransUnion GCC": "/companies/transunion.png",
  "Accenture": "/companies/accenture.png",
};

export function ExperiencePage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="text-xs font-mono text-primary mb-2">{"// career history"}</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Experience</h1>
          <p className="text-muted-foreground max-w-xl leading-relaxed">
            5 years of progressive data engineering — from building foundational GCP
            pipelines at Accenture, to cost-optimized PySpark systems at TransUnion,
            to multi-tenant airline platforms and GenAI products at Sabre.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => {
              const logo = companyLogos[exp.company];
              return (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pl-16"
                >
                  {/* Dot */}
                  <div
                    className={`absolute left-3.5 top-6 w-3 h-3 rounded-full border-2 ${
                      exp.current
                        ? "bg-primary border-primary shadow-md shadow-primary/50"
                        : "bg-background border-border"
                    }`}
                  />

                  <div className="rounded-2xl border border-border bg-card overflow-hidden">
                    {/* Header */}
                    <div className="px-6 pt-6 pb-4 border-b border-border/50">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-center gap-4">
                          {logo && (
                            <div className="w-12 h-12 rounded-xl border border-border bg-white flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                              <Image
                                src={logo}
                                alt={exp.company}
                                width={40}
                                height={40}
                                className="object-contain w-full h-full"
                              />
                            </div>
                          )}
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-semibold text-primary">
                                {exp.company}
                              </span>
                              {exp.current && (
                                <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                                  Current
                                </span>
                              )}
                            </div>
                            <h2 className="text-xl font-bold text-foreground">
                              {exp.role}
                            </h2>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground text-right shrink-0">
                          <div className="font-mono font-medium">{exp.period}</div>
                          <div>{exp.location}</div>
                        </div>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="px-6 py-5">
                      <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                        {exp.description}
                      </p>

                      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                        Key Contributions
                      </h3>
                      <ul className="space-y-3 mb-5">
                        {exp.highlights.map((h, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-sm">
                            <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span className="text-muted-foreground leading-relaxed">{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold mb-6">Education</h2>
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl border border-border bg-white flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                  <Image src="/education/presidency-university.png" alt="Presidency University" width={48} height={48} className="object-contain w-full h-full" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    B.Tech — Computer Science & Engineering
                  </h3>
                  <p className="text-sm text-primary mt-1">
                    Presidency University, Bengaluru
                  </p>
                </div>
              </div>
              <div className="text-sm text-muted-foreground font-mono">2021</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
