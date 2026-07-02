"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download, ExternalLink, MapPin, Mail, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/data/experience";
import { skillGroups } from "@/data/skills";

export function ResumePage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Download */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-xs font-mono text-primary mb-2">{"// resume"}</p>
            <h1 className="text-4xl font-bold">Kundhan Tanneru</h1>
            <p className="text-muted-foreground">Senior Data Science Engineer</p>
          </div>
          <Button size="lg" asChild>
            <a href="/Kundhan_DE_5YoE_2026.pdf" download="Kundhan_DE_5YoE_2026.pdf">
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </Button>
        </motion.div>

        {/* Resume card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-border bg-card overflow-hidden"
        >
          {/* Contact strip */}
          <div className="px-8 py-6 border-b border-border/50 bg-secondary/30">
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Bengaluru, India
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-primary" />
                kundhankumar.t@gmail.com
              </span>
              <a
                href="https://linkedin.com/in/kundhan-tanneru"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-primary" />
                LinkedIn <ExternalLink className="w-2.5 h-2.5" />
              </a>
              <a
                href="https://github.com/Kundhan-Tanneru"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-primary" />
                GitHub <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>

          <div className="px-8 py-8 space-y-8">
            {/* Summary */}
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                Summary
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Senior Data Science Engineer with 5 years of experience building large-scale
                event-driven data pipelines, multi-tenant GCP platforms, and production GenAI
                systems. Currently at Sabre Travel Technologies, engineering the data infrastructure
                for 10+ airline retailing platforms. Expert in Apache Beam/Dataflow, BigQuery,
                PySpark, Vertex AI, and Gemini APIs.
              </p>
            </section>

            {/* Experience */}
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
                Experience
              </h2>
              <div className="space-y-6">
                {experiences.map((exp) => {
                  const logoMap: Record<string, string> = {
                    "Sabre Travel Technologies": "/companies/sabre.png",
                    "TransUnion GCC": "/companies/transunion.png",
                    "Accenture": "/companies/accenture.png",
                  };
                  const logo = logoMap[exp.company];
                  return (
                  <div key={exp.company}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1">
                      <div className="flex items-center gap-3">
                        {logo && (
                          <div className="w-8 h-8 rounded-lg border border-border bg-white flex items-center justify-center shrink-0 overflow-hidden p-1">
                            <Image src={logo} alt={exp.company} width={28} height={28} className="object-contain w-full h-full" />
                          </div>
                        )}
                        <div>
                          <span className="font-semibold text-foreground">{exp.role}</span>
                          <span className="text-muted-foreground"> · </span>
                          <span className="text-primary">{exp.company}</span>
                          {exp.current && (
                            <span className="ml-2 text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                              Current
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground font-mono mt-1 sm:mt-0">
                        {exp.period}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground mb-2 pl-11">{exp.location}</div>
                    <ul className="space-y-1 mb-2">
                      {exp.highlights.slice(0, 4).map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-primary text-xs mt-0.5">•</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1 pl-11">
                      {exp.tags.slice(0, 8).map((t) => (
                        <Badge key={t} variant="secondary">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  );
                })}
              </div>
            </section>

            {/* Skills */}
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
                Core Skills
              </h2>
              <div className="space-y-3">
                {skillGroups.slice(0, 5).map((group) => (
                  <div key={group.category} className="flex flex-col sm:flex-row gap-2">
                    <span className="text-xs font-medium text-muted-foreground w-36 shrink-0 pt-0.5">
                      {group.category}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {group.skills.map((s) => (
                        <Badge
                          key={s.name}
                          variant={s.level === "expert" ? "default" : "secondary"}
                        >
                          {s.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                Education
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg border border-border bg-white flex items-center justify-center shrink-0 overflow-hidden p-1">
                    <Image src="/education/presidency-university.png" alt="Presidency University" width={36} height={36} className="object-contain w-full h-full" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-foreground">
                      B.Tech — Computer Science & Engineering
                    </div>
                    <div className="text-sm text-primary">Presidency University, Bengaluru</div>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground font-mono mt-1 sm:mt-0">2021</span>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
