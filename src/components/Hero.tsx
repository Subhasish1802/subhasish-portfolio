"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const FOCUS_AREAS = [
  {
    id: "rag",
    index: "01",
    label: "Hybrid RAG",
    headline: "Dense + Graph + FTS5 Retrieval at Scale",
    detail:
      "Built ECI-GPT end to end for 20 Election Commission officials: 331,899 searchable units across 23,207 document versions, OCR/vision PDF ingestion, and source-cited answers under 5 seconds.",
    specs: [
      ["Index Scale", "331,899 units / 26,477 files"],
      ["Retrieval", "ChromaDB + Neo4j + SQLite FTS5"],
      ["Latency", "< 5s with no-answer fallback"],
    ],
  },
  {
    id: "agents",
    index: "02",
    label: "Agentic Systems",
    headline: "Policy-Governed Multi-Agent Orchestration",
    detail:
      "Shipped Krishi Saathi using IBM CUGA (12 policies, 5 typed contracts) + ReAct fallback, and contributed typed policy observability to IBM CUGA Agent SDK (merged PR #492).",
    specs: [
      ["Orchestration", "LangGraph Subgraphs & IBM CUGA"],
      ["Observability", "Langfuse + OpenTelemetry"],
      ["Open Source", "cuga-agent PR #492 merged"],
    ],
  },
  {
    id: "voice",
    index: "03",
    label: "Voice AI",
    headline: "Real-Time Multilingual Speech-to-Speech",
    detail:
      "Integrated Parakeet ASR and Magpie TTS over WebSocket bridges for hands-free in-cabin EV assistants and English/Telugu agricultural decision support.",
    specs: [
      ["Speech Pipeline", "Parakeet ASR ↔ WebSocket ↔ Magpie TTS"],
      ["Languages", "English & Telugu"],
      ["Domain", "In-Car EV & Agri Decision Support"],
    ],
  },
];

export function Hero() {
  const [activeId, setActiveId] = useState("rag");
  const active = FOCUS_AREAS.find((f) => f.id === activeId) ?? FOCUS_AREAS[0];

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-5 pt-28 pb-20 sm:px-8 lg:pt-36 lg:pb-28"
    >
      {/* Top metadata bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.09] pb-5 font-mono text-xs text-zinc-400"
      >
        <div className="flex items-center gap-3">
          <span className="text-[#ff5c28]">BENGALURU, IN</span>
          <span className="text-zinc-700">·</span>
          <span>AI ENGINEER @ NXTGEN CLOUD</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.prLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100"
          >
            <span>IBM CUGA PR #492</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </motion.div>

      {/* Main editorial headline */}
      <div className="mt-12 lg:mt-16">
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl leading-[1.04] font-semibold tracking-tight text-zinc-100 sm:text-6xl lg:text-[4.5rem]"
          >
            Taking{" "}
            <span className="font-serif font-normal italic text-zinc-300">
              Generative AI
            </span>{" "}
            from
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl leading-[1.04] font-semibold tracking-tight text-zinc-100 sm:text-6xl lg:text-[4.5rem]"
          >
            prototype to{" "}
            <span className="text-[#ff5c28]">production</span>.
          </motion.div>
        </div>
      </div>

      {/* Asymmetric two-column split */}
      <div className="mt-12 grid gap-10 border-t border-white/[0.09] pt-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="flex flex-col justify-between lg:col-span-5"
        >
          <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-zinc-100 px-5 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-[#ff5c28]"
            >
              <span>Selected Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="border border-white/15 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
            >
              Get in touch
            </a>
          </div>
        </motion.div>

        {/* Interactive Systems Spec Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="border border-white/[0.1] bg-zinc-950/60 lg:col-span-7"
        >
          <div className="grid grid-cols-3 border-b border-white/[0.09]">
            {FOCUS_AREAS.map((area) => {
              const isSelected = area.id === activeId;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveId(area.id)}
                  className={`relative flex items-center justify-between border-r border-white/[0.09] px-4 py-3 text-left font-mono text-xs transition-colors last:border-r-0 ${
                    isSelected
                      ? "bg-white/[0.04] text-zinc-100"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <span>
                    <span className="mr-1.5 text-[#ff5c28]">{area.index}</span>
                    {area.label}
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="hero-spec-indicator"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#ff5c28]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <h2 className="text-lg font-semibold text-zinc-100 sm:text-xl">
                  {active.headline}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {active.detail}
                </p>

                <dl className="mt-6 divide-y divide-white/[0.07] border-t border-white/[0.07]">
                  {active.specs.map(([key, val]) => (
                    <div
                      key={key}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-2.5 font-mono text-xs"
                    >
                      <dt className="text-zinc-500">{key}</dt>
                      <dd className="text-zinc-200">{val}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
