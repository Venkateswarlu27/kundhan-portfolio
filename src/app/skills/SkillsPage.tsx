"use client";

import { motion } from "framer-motion";
import { Cloud, Zap, Cpu, Database, Code, Layers, Settings } from "lucide-react";
import { skillGroups } from "@/data/skills";

const iconMap: Record<string, React.ElementType> = {
  cloud: Cloud,
  zap: Zap,
  cpu: Cpu,
  database: Database,
  code: Code,
  layers: Layers,
  settings: Settings,
};

const levelConfig = {
  expert: {
    label: "Expert",
    dot: "bg-primary",
    chips: "bg-primary text-primary-foreground border-transparent",
  },
  proficient: {
    label: "Working Experience",
    dot: "bg-primary/40",
    chips: "bg-transparent text-primary border-primary/40",
  },
  familiar: {
    label: "Familiar",
    dot: "bg-muted-foreground/30",
    chips: "bg-secondary text-muted-foreground border-transparent",
  },
} as const;

export function SkillsPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-primary mb-2">{"// technology"}</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Skills</h1>
          <p className="text-muted-foreground max-w-xl leading-relaxed">
            5 years of hands-on production experience across the modern data
            engineering and AI stack — primarily on GCP, with solid AWS coverage.
          </p>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-5 mt-6">
            {(["expert", "proficient", "familiar"] as const).map((level) => (
              <div key={level} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className={`w-2.5 h-2.5 rounded-sm ${levelConfig[level].dot}`} />
                <span>{levelConfig[level].label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillGroups.map((group, i) => {
            const Icon = iconMap[group.icon] ?? Cloud;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                className="rounded-2xl border border-border bg-card p-6 hover:border-primary/20 transition-colors"
              >
                {/* Card header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-[18px] h-[18px] text-primary" />
                  </div>
                  <h2 className="font-semibold text-foreground">{group.category}</h2>
                </div>

                {/* Skill groups — compact row format */}
                <div className="space-y-4">
                  {(["expert", "proficient", "familiar"] as const).map((level) => {
                    const skills = group.skills.filter((s) => s.level === level);
                    if (skills.length === 0) return null;
                    const cfg = levelConfig[level];
                    return (
                      <div key={level}>
                        {/* Tier label */}
                        <div className="flex items-center gap-1.5 mb-2">
                          <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${cfg.dot}`} />
                          <span className="text-xs font-medium text-muted-foreground">
                            {cfg.label}
                          </span>
                        </div>
                        {/* Skill chips on a single wrapped row */}
                        <div className="flex flex-wrap gap-1.5 pl-4">
                          {skills.map((skill) => (
                            <span
                              key={skill.name}
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border ${cfg.chips}`}
                            >
                              {skill.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 rounded-2xl border border-border bg-secondary/40 px-8 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
        >
          {[
            { value: "7+", label: "Skill Categories" },
            { value: "5", label: "Cloud Services" },
            { value: "3", label: "GenAI Frameworks" },
            { value: "5+", label: "Years Production" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-bold font-mono text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
