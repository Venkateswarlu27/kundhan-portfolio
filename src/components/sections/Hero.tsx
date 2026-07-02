"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const roles = [
  "Senior Data Engineer",
  "GCP Data Architect",
  "GenAI Systems Builder",
  "Pipeline Engineer",
];

const stats = [
  { value: "5", label: "Years Experience", suffix: "+" },
  { value: "10", label: "Airlines Served", suffix: "+" },
  { value: "40", label: "Cloud Cost Saved", suffix: "%" },
  { value: "3", label: "GenAI Systems", suffix: "" },
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-100" />
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
      <div className="absolute top-1/3 -left-64 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-64 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">
          {/* Left: Text */}
          <div className="flex-1 max-w-2xl">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open to Senior DE · AI/ML · Staff Engineer roles
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient">Kundhan</span>
            </motion.h1>

            {/* Animated cycling role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-2 mb-6 h-9"
            >
              <span className="text-muted-foreground font-mono text-sm shrink-0">~/</span>
              <div className="relative overflow-hidden h-9 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="px-3 py-1 rounded-md bg-primary/10 border border-primary/20 text-sm text-primary font-mono whitespace-nowrap"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-muted-foreground leading-relaxed mb-8"
            >
              I build large-scale data platforms and production GenAI systems on GCP.
              Currently at{" "}
              <span className="text-foreground font-medium">Sabre Travel Technologies</span>{" "}
              — engineering the data backbone for airline retailing across 10+ global carriers,
              and shipping RAG chatbots and conversation analytics pipelines powered by Gemini.
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex items-center gap-1.5 text-sm text-muted-foreground mb-8"
            >
              <MapPin className="w-4 h-4" />
              Bengaluru, India
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 mb-12"
            >
              <Button asChild size="lg">
                <Link href="/projects">
                  View Projects
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/Kundhan_DE_5YoE_2026.pdf" download="Kundhan_DE_5YoE_2026.pdf">
                  <Download className="w-4 h-4" />
                  Resume
                </a>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link href="/contact">
                  <Sparkles className="w-4 h-4" />
                  Get in Touch
                </Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl border border-border bg-card/50 backdrop-blur-sm text-center"
                >
                  <div className="text-2xl font-bold text-foreground font-mono">
                    {stat.value}
                    <span className="text-primary">{stat.suffix}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex lg:shrink-0 lg:items-center lg:justify-center mt-12 lg:mt-0"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 blur-2xl scale-110" />
              {/* ring renders outside the box so image fills edge-to-edge */}
              <div className="relative w-64 h-64 xl:w-72 xl:h-72 rounded-full overflow-hidden shadow-2xl shadow-primary/10 ring-1 ring-primary/20">
                <Image
                  src="/profile/avatar.jpg"
                  alt="Kundhan Tanneru"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1.5 rounded-full border border-border bg-background/90 backdrop-blur-sm text-xs font-mono text-foreground shadow-sm">
                Kundhan Kumar Tanneru
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
