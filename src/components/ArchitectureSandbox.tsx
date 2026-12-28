"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, CheckCircle2, Shield, Cpu, Database } from "lucide-react";

const SCENARIOS = [
  {
    id: "eci",
    tab: "ECI-GPT (RAG)",
    query: '"What is the updated EVM sealing protocol for polling stations?"',
    latency: "3.4s",
    badge: "331,899 units · 0 hallucinations",
    steps: [
      {
        stage: "Chroma Dense + SQLite FTS5",
        detail: "Matched 14 candidate chunks across 23,207 doc versions",
        ms: "420ms",
        icon: Database,
      },
      {
        stage: "Reranker & Evidence Gate",
        detail: "Verified page #42 table & 2 official-links records",
        ms: "680ms",
        icon: Shield,
      },
      {
        stage: "Cited Synthesis",
        detail: "Returned source-cited answer with no-answer fallback armed",
        ms: "2,300ms",
        icon: CheckCircle2,
      },
    ],
  },
  {
    id: "krishi",
    tab: "Krishi Saathi (CUGA)",
    query: '"తెలుగు: రేపు గుంటూరులో మిర్చి ధర మరియు వర్ష సూచన ఏమిటి?"',
    latency: "2.1s",
    badge: "12 policies · 5 typed contracts",
    steps: [
      {
        stage: "IBM CUGA Hybrid Router",
        detail: "Classified 2-specialist synthesis (Market + Weather)",
        ms: "190ms",
        icon: Cpu,
      },
      {
        stage: "Policy & Typed Contracts",
        detail: "Passed 12 governance policies & Telugu-grounded RAG",
        ms: "840ms",
        icon: Shield,
      },
      {
        stage: "Langfuse Trace & Answer",
        detail: "Logged prompt/tool/final spans; 10/10 behavioral checks OK",
        ms: "1,070ms",
        icon: CheckCircle2,
      },
    ],
  },
  {
    id: "buddy",
    tab: "AI Buddy (Voice EV)",
    query: '"Find fast chargers along my Bengaluru → Mysuru route & check tire PSI"',
    latency: "1.6s",
    badge: "Parakeet ASR ↔ Magpie TTS",
    steps: [
      {
        stage: "Parakeet ASR WebSocket",
        detail: "Streamed hands-free voice intent in real time",
        ms: "280ms",
        icon: Cpu,
      },
      {
        stage: "MapmyIndia GeoJSON + Chroma",
        detail: "Queried live traffic route + vehicle manual PSI spec",
        ms: "590ms",
        icon: Database,
      },
      {
        stage: "Magpie TTS Cabin Audio",
        detail: "Synthesized multi-stop EV plan & PSI guidance",
        ms: "730ms",
        icon: CheckCircle2,
      },
    ],
  },
];

export function ArchitectureSandbox() {
  const [selectedId, setSelectedId] = useState("eci");
  const [runKey, setRunKey] = useState(0);

  const active = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  return (
    <div
      id="sandbox"
      className="mt-10 rounded-xl border border-slate-800/90 bg-slate-900/60 p-5 shadow-lg backdrop-blur-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
        <div className="flex flex-wrap gap-1.5">
          {SCENARIOS.map((sc) => {
            const isActive = sc.id === selectedId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setSelectedId(sc.id);
                  setRunKey((k) => k + 1);
                }}
                className={`relative rounded-md px-3 py-1.5 font-mono text-xs transition-transform active:scale-[0.97] ${
                  isActive
                    ? "bg-teal-400/15 text-teal-300"
                    : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"
                }`}
              >
                {sc.tab}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setRunKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 rounded-md border border-teal-400/30 bg-teal-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-teal-300 transition-all hover:bg-teal-400/20 active:scale-[0.97]"
        >
          <Play className="h-3 w-3" />
          <span>Replay Trace</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${active.id}-${runKey}`}
          initial={{ opacity: 0, filter: "blur(3px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(3px)" }}
          transition={{ duration: 0.24 }}
          className="mt-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-950/70 px-3.5 py-2.5 font-mono text-xs">
            <span className="text-slate-200">{active.query}</span>
            <span className="text-teal-300">{active.latency}</span>
          </div>

          <div className="mt-3 space-y-2">
            {active.steps.map((st, idx) => {
              const Icon = st.icon;
              return (
                <motion.div
                  key={st.stage}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.14 }}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-800/80 bg-slate-900/50 px-3.5 py-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                    <div>
                      <p className="text-xs font-semibold text-slate-200">
                        {st.stage}
                      </p>
                      <p className="text-xs text-slate-400">{st.detail}</p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-slate-500">
                    {st.ms}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-3 font-mono text-[11px] text-slate-500">
            Telemetry: <span className="text-slate-300">{active.badge}</span>
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
