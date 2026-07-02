"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Calendar,
  ArrowRight,
  Database,
  Cpu,
  Cloud,
  Code,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const interests = [
  {
    icon: Database,
    label: "Data Engineering",
    desc: "Large-scale event-driven pipelines, Medallion architecture, schema evolution",
  },
  {
    icon: Cpu,
    label: "Generative AI",
    desc: "RAG systems, LLM evaluation, multi-agent orchestration, Gemini on Vertex AI",
  },
  {
    icon: Cloud,
    label: "Cloud Architecture",
    desc: "Multi-tenant GCP platforms, Terraform IaC, cost optimization",
  },
  {
    icon: Code,
    label: "Systems Thinking",
    desc: "End-to-end data lineage, observability, debugging structured pipelines",
  },
];

export function AboutContent() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="text-xs font-mono text-primary mb-2">{"// about me"}</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Who I Am
          </h1>
        </motion.div>

        {/* Profile photo — mobile only (desktop shows in sidebar) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="flex lg:hidden mb-8"
        >
          <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-border shadow-md">
            <Image src="/profile/avatar.jpg" alt="Kundhan Tanneru" fill className="object-cover" priority />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m a Senior Data Science Engineer with{" "}
                <span className="text-foreground font-medium">5 years of experience</span>{" "}
                building large-scale data pipelines and GenAI systems, primarily on Google
                Cloud Platform. I started at Accenture, built the foundation of my GCP expertise
                while working on Diageo&apos;s data pipelines, then moved to TransUnion where I
                built PySpark processing modules and reduced cloud costs by 40%. Now at
                Sabre Travel Technologies, I&apos;m engineering the data layer for one of the
                world&apos;s largest airline retailing platforms.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                At Sabre, I own DataHub — a multi-tenant Medallion data platform serving 10+ airlines
                (Virgin Australia, JetBlue, Air Serbia, Riyadh Air) with millions of events per day
                flowing through a Pub/Sub → Dataflow → BigQuery pipeline orchestrated by Cloud Composer.
                Beyond data engineering, I&apos;ve shipped production GenAI systems: a RAG chatbot for
                airport operations (DW Air), a conversation analytics pipeline powered by Gemini
                (Travis), and an internal AI-powered TPM automation platform.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I think in systems — how data moves, where lineage breaks, how to design pipelines
                that are replayable, observable, and schema-resilient. I care about building things
                that work in production at scale, not just in notebooks.
              </p>
            </div>

            {/* What I&apos;m focused on */}
            <div>
              <h2 className="text-xl font-semibold mb-4">What I&apos;m Building</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {interests.map(({ icon: Icon, label, desc }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-border bg-card p-4 flex gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-sm mb-1">{label}</div>
                      <div className="text-xs text-muted-foreground leading-relaxed">
                        {desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button asChild>
                <Link href="/projects">
                  See My Projects <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Profile photo — desktop */}
            <div className="hidden lg:flex justify-center">
              <div className="relative w-40 h-40 rounded-2xl overflow-hidden border-2 border-border shadow-lg">
                <Image src="/profile/avatar.jpg" alt="Kundhan Tanneru" fill className="object-cover" priority />
              </div>
            </div>

            {/* Quick facts */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-4">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                Quick Facts
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>Bengaluru, India</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-primary shrink-0" />
                  <span>5 years of experience</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-7 h-7 rounded-md border border-border bg-white flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                    <Image src="/education/presidency-university.png" alt="Presidency University" width={24} height={24} className="object-contain w-full h-full" />
                  </div>
                  <div>
                    <div>B.Tech, CS&E</div>
                    <div className="text-xs text-muted-foreground">
                      Presidency University, Bengaluru — 2021
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Career at a glance */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-4">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                Career at a Glance
              </h3>
              <div className="space-y-3">
                {[
                  { co: "Sabre", logo: "/companies/sabre.png", role: "Sr. Data Science Engineer", period: "2025–now", current: true },
                  { co: "TransUnion GCC", logo: "/companies/transunion.png", role: "Data Engineer", period: "2024", current: false },
                  { co: "Accenture", logo: "/companies/accenture.png", role: "Data Engineer", period: "2021–2024", current: false },
                ].map((item) => (
                  <div key={item.co} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg border border-border bg-white flex items-center justify-center shrink-0 overflow-hidden p-1">
                      <Image src={item.logo} alt={item.co} width={28} height={28} className="object-contain w-full h-full" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <div className="text-sm font-medium truncate">{item.co}</div>
                        {item.current && (
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {item.role} · {item.period}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Open to */}
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-semibold text-foreground">Open to Opportunities</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Seeking Senior DE / AI Engineer / Staff Engineer roles at Google,
                Databricks, Snowflake, Uber, Microsoft, and high-growth startups.
              </p>
              <Link
                href="/contact"
                className="text-xs text-primary hover:underline inline-flex items-center gap-1"
              >
                Let&apos;s connect <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
