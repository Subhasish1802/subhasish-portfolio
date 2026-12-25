"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  GitPullRequest,
  Sparkles,
  Cpu,
  Database,
  ShieldCheck,
  Radio,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SpotlightCard } from "./MotionPrimitives";

const PIPELINE_STEPS = [
  {
    id: "ingest",
    label: "Multimodal / Voice Ingress",
    detail: "Parakeet ASR · WebSocket · OCR/Vision",
    icon: Radio,
    color: "text-cyan-300 border-cyan-400/30 bg-cyan-500/10",
  },
  {
    id: "retrieve",
    label: "Hybrid Graph + Vector RAG",
    detail: "ChromaDB + Neo4j + SQLite FTS5 · Reranker",
    icon: Database,
    color: "text-sky-300 border-sky-400/30 bg-sky-500/10",
  },
  {
    id: "orchestrate",
    label: "Policy-Governed Agent Layer",
    detail: "LangGraph Subgraphs · IBM CUGA · 12 Policies",
    icon: ShieldCheck,
    color: "text-violet-300 border-violet-400/30 bg-violet-500/10",
  },
  {
    id: "deliver",
    label: "Grounded Output & Telemetry",
    detail: "Source Citations · Langfuse · Magpie TTS",
    icon: Cpu,
    color: "text-emerald-300 border-emerald-400/30 bg-emerald-500/10",
  },
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.cyclingRoles.length);
    }, 2800);

    const stepTimer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 2000);

    return () => {
      clearInterval(roleTimer);
      clearInterval(stepTimer);
    };
  }, []);

  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl px-4 pt-32 pb-20 sm:px-6 lg:pt-40 lg:pb-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.15)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{PROFILE.tagline}</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[3.75rem] lg:leading-[1.08]">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          {/* Cycling specialty line */}
          <div className="mt-4 flex h-9 items-center gap-2.5 text-lg font-medium text-slate-300 sm:text-xl">
            <span className="font-mono text-sm text-cyan-400">&gt;</span>
            <span>Architecting</span>
            <div className="relative h-8 flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.cyclingRoles[roleIndex]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute inset-0 flex items-center font-semibold text-white"
                >
                  {PROFILE.cyclingRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {PROFILE.summary}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.28)] transition-all hover:scale-[1.02] hover:shadow-[0_0_36px_rgba(139,92,246,0.38)] active:scale-[0.98]"
            >
              <span>Explore Selected Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4 text-cyan-300"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.prLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
            >
              <GitPullRequest className="h-4 w-4 text-violet-300" />
              <span>IBM CUGA PR #492</span>
            </a>
          </div>
        </motion.div>

        {/* Right column: Animated Architecture Telemetry Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <SpotlightCard
            className="p-5 sm:p-6"
            spotlightColor="rgba(139, 92, 246, 0.16)"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  agent_runtime.pipeline
                </span>
              </div>
              <span className="rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                PRODUCTION
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {PIPELINE_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeStep === index;
                return (
                  <motion.div
                    key={step.id}
                    animate={{
                      scale: isActive ? 1.015 : 1,
                      borderColor: isActive
                        ? "rgba(34, 211, 238, 0.45)"
                        : "rgba(255, 255, 255, 0.08)",
                      backgroundColor: isActive
                        ? "rgba(15, 23, 42, 0.85)"
                        : "rgba(15, 23, 42, 0.35)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="relative flex items-center gap-3.5 rounded-xl border p-3.5"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${step.color}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-slate-100">
                          {step.label}
                        </p>
                        {isActive && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                        )}
                      </div>
                      <p className="mt-0.5 truncate font-mono text-xs text-slate-400">
                        {step.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 font-mono text-xs text-slate-400">
              <span>Fallback: Deterministic + ReAct</span>
              <span className="text-cyan-300">P95 &lt; 5.0s</span>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Metrics Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4"
      >
        {PROFILE.heroStats.map((stat) => (
          <SpotlightCard key={stat.label} className="p-4 sm:p-5">
            <p className="font-mono text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
              {stat.label}
            </p>
          </SpotlightCard>
        ))}
      </motion.div>
    </section>
  );
}
