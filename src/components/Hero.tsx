"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play, Pause } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface Chapter {
  step: number;
  tag: string;
  title: string;
  copy: string;
  metric: string;
}

const CHAPTERS: Chapter[] = [
  {
    step: 1,
    tag: "01 · INGEST",
    title: "Raw PDFs, voice streams, and live routes enter in parallel.",
    copy: "3–100+ page scanned Election Commission PDFs, Parakeet ASR WebSocket audio, and MapmyIndia GeoJSON enter without blocking.",
    metric: "35,830 files · Parakeet ASR · GeoJSON",
  },
  {
    step: 2,
    tag: "02 · EXTRACT",
    title: "OCR, vision, and semantic chunking strip noise into structure.",
    copy: "Digital text extraction pairs with OCR/vision on scanned pages—preserving page numbers and table relationships.",
    metric: "26,477 deduplicated files · 28,745 sections",
  },
  {
    step: 3,
    tag: "03 · INDEX",
    title: "Out come dense vectors, graph edges, and keyword rows.",
    copy: "ChromaDB embeddings, Neo4j entity graphs, and SQLite FTS5 keyword indexes synchronize across versioned releases.",
    metric: "331,899 searchable units · 23,207 versions",
  },
  {
    step: 4,
    tag: "04 · GOVERN",
    title: "Policy-guided agents route each query to the right specialist.",
    copy: "Deterministic fast paths keep simple queries instant while IBM CUGA enforces 12 policies and 5 typed tool contracts.",
    metric: "12 policies · 5 contracts · PR #492 merged",
  },
  {
    step: 5,
    tag: "05 · DELIVER",
    title: "Verified, source-cited answers arrive in under 5 seconds.",
    copy: "Strict no-answer fallbacks prevent hallucination, Langfuse traces every tool call, and Magpie TTS speaks back in real time.",
    metric: "< 5s P95 latency · Langfuse + OpenTelemetry",
  },
];

const WAVEFORM_BARS = [
  28, 64, 42, 85, 51, 94, 38, 72, 60, 88, 33, 79, 55, 91, 45, 68, 82, 37, 74,
  58, 96, 48, 67, 84, 39, 76, 52, 89, 41, 63, 78, 44,
];

function AshParticleCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !active) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let raf = 0;
    const w = (canvas.width = canvas.offsetWidth);
    const h = (canvas.height = canvas.offsetHeight);

    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 1.1,
      vy: -Math.random() * 0.9 - 0.2,
      size: Math.random() * 2 + 0.8,
      alpha: Math.random() * 0.7 + 0.2,
      color: Math.random() > 0.35 ? "#c6f24e" : "#ffb057",
    }));

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) {
          p.y = h;
          p.x = Math.random() * w;
        }
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export function Hero() {
  const [step, setStep] = useState(1);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStep((prev) => (prev >= 5 ? 1 : prev + 1));
    }, 3400);
    return () => clearInterval(timer);
  }, [playing]);

  const current = CHAPTERS[step - 1];

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-5 pt-24 pb-16 sm:px-8 lg:pt-28 lg:pb-24"
    >
      {/* Top identity strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26292e] pb-4 font-mono text-xs text-[#9da3ab]">
        <div className="flex items-center gap-2.5">
          <span className="text-[#ff3b30]">SUBHASISH PADHI</span>
          <span className="text-[#363a41]">/</span>
          <span>GENERATIVE AI · RAG · AGENTIC SYSTEMS · VOICE AI</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-white"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.prLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-white"
          >
            <span>IBM CUGA PR #492</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Main 2-column Scrollytelling Stage */}
      <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Headline + Interactive 5-Chapter Narrative */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <h1 className="text-[clamp(36px,4.2vw,58px)] leading-[1.04] font-semibold tracking-[-0.028em] text-white">
              AI systems built from{" "}
              <span className="text-[#ff3b30]">idea to production</span>.
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#9da3ab]">
              {PROFILE.summary}
            </p>
          </div>

          {/* Synchronized Chapter Readout */}
          <div className="mt-8 border-t border-[#26292e] pt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <span className="font-mono text-xs text-[#ff3b30]">
                  {current.tag}
                </span>
                <h2 className="mt-2 text-xl font-semibold tracking-[-0.015em] text-white sm:text-2xl">
                  {current.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#9da3ab]">
                  {current.copy}
                </p>
                <p className="mt-3 font-mono text-xs text-[#e8eaed]">
                  {current.metric}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* 1 2 3 4 5 Step Controls + Play/Pause + CTA */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {CHAPTERS.map((c) => {
                  const active = c.step === step;
                  return (
                    <button
                      key={c.step}
                      type="button"
                      onClick={() => {
                        setStep(c.step);
                        setPlaying(false);
                      }}
                      className={`h-8 w-8 rounded-[2px] border font-mono text-xs tabular-nums transition-all duration-150 ${
                        active
                          ? "border-[#ff3b30] bg-[#ff3b30] font-semibold text-white"
                          : "border-[#363a41] bg-[#121316] text-[#9da3ab] hover:border-[#e8eaed] hover:text-white"
                      }`}
                    >
                      {c.step}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
                  className="ml-1 flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#363a41] bg-[#121316] text-[#9da3ab] transition-colors hover:text-white"
                >
                  {playing ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#ff3b30] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                <span>Follow the systems</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Precision Instrumentation Stage (#0a0b0d) */}
        <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[3px] border border-[#26292e] bg-[#0a0b0d] p-5 sm:p-6 lg:col-span-6">
          <AshParticleCanvas active={step === 5} />

          {/* Stage Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#26292e] pb-3 font-mono text-[11px] text-[#9da3ab]">
            <span>PIPELINE_STAGE // 0{step} OF 05</span>
            <span className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor:
                    step === 1
                      ? "#ffb057"
                      : step === 2
                        ? "#74a7ff"
                        : step === 3
                          ? "#3fe0cf"
                          : step === 4
                            ? "#f2f3f5"
                            : "#c6f24e",
                }}
              />
              <span>
                {step === 1
                  ? "RAW_INPUT"
                  : step === 2
                    ? "OCR_SCAN"
                    : step === 3
                      ? "512D_VECTOR"
                      : step === 4
                        ? "SHARD_POLICY"
                        : "VERIFIED_OUT"}
              </span>
            </span>
          </div>

          {/* Stage Body: Morphs per step */}
          <div className="relative z-10 my-auto py-6">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="vis-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="grid gap-3 sm:grid-cols-2"
                >
                  <div className="rounded-[2px] border border-[#ffb057]/40 bg-[#121316] p-4">
                    <span className="font-mono text-[10px] text-[#ffb057]">
                      VOICE + STREAM
                    </span>
                    <p className="mt-2 text-sm font-semibold text-white">
                      Parakeet ASR
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#9da3ab]">
                      English · Telugu · In-Car
                    </p>
                  </div>
                  <div className="rounded-[2px] border border-[#74a7ff]/40 bg-[#121316] p-4">
                    <span className="font-mono text-[10px] text-[#74a7ff]">
                      SCANNED CORPUS
                    </span>
                    <p className="mt-2 text-sm font-semibold text-white">
                      3–100+ Page PDFs
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#9da3ab]">
                      35,830 raw documents
                    </p>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="vis-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="relative overflow-hidden rounded-[2px] border border-[#74a7ff]/50 bg-[#101215] p-4"
                >
                  {/* Sweeping OCR Scanline */}
                  <div className="animate-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#74a7ff] shadow-[0_0_16px_2px_#74a7ff]" />
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#74a7ff]">
                    <span>OCR / VISION EXTRACTION</span>
                    <span>PAGE_REF + TABLES</span>
                  </div>
                  <div className="mt-4 space-y-2 font-mono text-xs">
                    {[
                      ["doc_id", "ECI-2026-DIR-041", "99%"],
                      ["table_rows", "14 preserved", "98%"],
                      ["lang_mode", "EN / TE grounded", "97%"],
                      ["dedup_hash", "26,477 unique", "99%"],
                    ].map(([k, v, conf]) => (
                      <div
                        key={k}
                        className="flex items-center justify-between border border-[#26292e] bg-[#121316] px-3 py-1.5"
                      >
                        <span className="text-[#9da3ab]">{k}</span>
                        <span className="text-white">{v}</span>
                        <span className="text-[#74a7ff]">{conf}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="vis-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-4"
                >
                  <div className="rounded-[2px] border border-[#3fe0cf]/45 bg-[#101215] p-4">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#3fe0cf]">
                      <span>CHROMA DENSE EMBEDDING</span>
                      <span>331,899 UNITS</span>
                    </div>
                    <div className="mt-4 flex h-16 items-end gap-1">
                      {WAVEFORM_BARS.map((height, i) => (
                        <motion.span
                          key={i}
                          initial={{ height: "10%" }}
                          animate={{ height: `${height}%` }}
                          transition={{
                            duration: 0.45,
                            delay: i * 0.015,
                            ease: [0.2, 0.8, 0.2, 1],
                          }}
                          className="flex-1 bg-[#3fe0cf]"
                          style={{ opacity: 0.4 + (height / 100) * 0.6 }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                    <div className="border border-[#26292e] bg-[#121316] px-3 py-2 text-[#e8eaed]">
                      Neo4j Graph · 100K–500K+
                    </div>
                    <div className="border border-[#26292e] bg-[#121316] px-3 py-2 text-[#74a7ff]">
                      SQLite FTS5 · Reranked
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="vis-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#f2f3f5]">
                    <span>IBM CUGA · LANGGRAPH SUBGRAPHS</span>
                    <span>12 POLICIES</span>
                  </div>
                  <div className="grid grid-cols-8 gap-1.5">
                    {Array.from({ length: 24 }, (_, idx) => {
                      const lit = idx === 3 || idx === 11 || idx === 19;
                      return (
                        <div
                          key={idx}
                          className={`h-6 rounded-[2px] border transition-all ${
                            lit
                              ? "border-[#ff3b30] bg-[#ff3b30]/25 shadow-[0_0_12px_rgba(255,59,48,0.5)]"
                              : "border-[#26292e] bg-[#121316]"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <p className="font-mono text-xs text-[#9da3ab]">
                    Ordered policy observability · Tool approval/denial · ReAct
                    fallback
                  </p>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="vis-5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="rounded-[2px] border border-[#c6f24e]/50 bg-[#101215] p-4"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#c6f24e]">
                    <span>GROUNDED RESPONSE</span>
                    <span>LATENCY: &lt; 5.0s</span>
                  </div>
                  <p className="mt-3 text-sm font-medium text-white">
                    Source-cited answer delivered with page &amp; official-link
                    references, Langfuse trace attached, and Magpie TTS audio
                    bridge ready.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-[#9da3ab]">
                    <span className="border border-[#26292e] bg-[#121316] px-2 py-1">
                      /cuga/health: OK
                    </span>
                    <span className="border border-[#26292e] bg-[#121316] px-2 py-1">
                      10/10 behavioral checks
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Stage Footer Progress Bar */}
          <div className="relative z-10 border-t border-[#26292e] pt-3">
            <div className="h-[2px] w-full bg-[#26292e]">
              <motion.div
                animate={{ width: `${(step / 5) * 100}%` }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                className="h-full bg-[#ff3b30]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
