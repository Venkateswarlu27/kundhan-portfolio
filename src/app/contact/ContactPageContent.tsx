"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Copy, Check, Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const email = "kundhankumar.t@gmail.com";

export function ContactPageContent() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="text-xs font-mono text-primary mb-2">{"// say hello"}</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-muted-foreground max-w-xl leading-relaxed">
            I&apos;m open to senior Data Engineering, AI/ML Engineering, and Staff Engineer roles
            at Google, Databricks, Snowflake, Uber, Microsoft, and high-growth startups. If
            you&apos;re working on something ambitious in data infrastructure or AI, I&apos;d love to talk.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl border border-border bg-card p-6 flex flex-col gap-4"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <Image src="/social/gmail.png" alt="Gmail" width={48} height={48} className="object-contain" />
            </div>
            <div>
              <div className="font-semibold mb-1">Email</div>
              <div className="text-sm text-muted-foreground mb-3 font-mono">
                {email}
              </div>
              <div className="flex gap-2">
                <Button asChild size="sm">
                  <a href={`mailto:${email}`}>
                    <Mail className="w-3.5 h-3.5" />
                    Send Email
                  </a>
                </Button>
                <Button variant="outline" size="sm" onClick={copyEmail}>
                  {copied ? (
                    <><Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!</>
                  ) : (
                    <><Copy className="w-3.5 h-3.5" /> Copy</>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>

          {/* LinkedIn */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl border border-border bg-card p-6 flex flex-col gap-4"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <Image src="/social/linkedin.png" alt="LinkedIn" width={48} height={48} className="object-contain rounded-lg" />
            </div>
            <div>
              <div className="font-semibold mb-1">LinkedIn</div>
              <div className="text-sm text-muted-foreground mb-3">
                Best for professional outreach and recruiter connections.
              </div>
              <Button asChild size="sm" variant="outline">
                <a
                  href="https://linkedin.com/in/kundhan-tanneru"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect on LinkedIn
                </a>
              </Button>
            </div>
          </motion.div>

          {/* GitHub */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl border border-border bg-card p-6 flex flex-col gap-4"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <Image src="/social/github.png" alt="GitHub" width={44} height={44} className="object-contain rounded-full" />
            </div>
            <div>
              <div className="font-semibold mb-1">GitHub</div>
              <div className="text-sm text-muted-foreground mb-3">
                Open-source work, side projects, and code samples.
              </div>
              <Button asChild size="sm" variant="outline">
                <a
                  href="https://github.com/Kundhan-Tanneru"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View GitHub
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-xl border border-primary/20 bg-primary/5 p-6 flex flex-col gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="font-semibold mb-1">Location</div>
              <div className="text-sm text-muted-foreground mb-2">Bengaluru, India</div>
              <div className="flex items-center gap-2 text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400">Open to remote or relocation</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xs text-muted-foreground text-center mt-8"
        >
          I typically respond within 24–48 hours. For urgent hiring enquiries, LinkedIn is fastest.
        </motion.p>
      </div>
    </div>
  );
}
