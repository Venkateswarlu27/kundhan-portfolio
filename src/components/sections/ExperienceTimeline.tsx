"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { experiences } from "@/data/experience";
import { Badge } from "@/components/ui/badge";

const companyLogos: Record<string, string> = {
  "Sabre Travel Technologies": "/companies/sabre.png",
  "TransUnion GCC": "/companies/transunion.png",
  "Accenture": "/companies/accenture.png",
};

export function ExperienceTimeline() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-xs font-mono text-primary mb-2">{"// career"}</p>
            <h2 className="text-3xl sm:text-4xl font-bold">Experience</h2>
            <p className="text-muted-foreground mt-2">
              5 years across 3 companies — from foundation GCP work to multi-tenant
              airline platforms and production GenAI systems.
            </p>
          </div>
          <Link
            href="/experience"
            className="hidden sm:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Full timeline <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-border to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, i) => {
              const logo = companyLogos[exp.company];
              return (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pl-12 sm:pl-20"
                >
                  {/* Dot */}
                  <div
                    className={`absolute left-2.5 sm:left-6 w-3 h-3 rounded-full border-2 top-5 ${
                      exp.current
                        ? "bg-primary border-primary shadow-lg shadow-primary/40"
                        : "bg-background border-border"
                    }`}
                  />

                  <div className="rounded-xl border border-border bg-card p-6 hover:border-primary/20 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        {logo && (
                          <div className="w-10 h-10 rounded-lg border border-border bg-white flex items-center justify-center shrink-0 overflow-hidden p-1">
                            <Image
                              src={logo}
                              alt={exp.company}
                              width={36}
                              height={36}
                              className="object-contain w-full h-full"
                            />
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-sm font-semibold text-primary">
                              {exp.company}
                            </span>
                            {exp.current && (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                                Current
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-semibold text-foreground">
                            {exp.role}
                          </h3>
                        </div>
                      </div>
                      <div className="text-right text-sm text-muted-foreground shrink-0">
                        <div className="font-mono">{exp.period}</div>
                        <div>{exp.location}</div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <ul className="space-y-2 mb-4">
                      {exp.highlights.slice(0, 3).map((h, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="text-primary mt-1 text-xs">▸</span>
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.slice(0, 6).map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                      {exp.tags.length > 6 && (
                        <Badge variant="outline">+{exp.tags.length - 6}</Badge>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
