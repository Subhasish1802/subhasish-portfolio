"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ParticleRail, type RailNode } from "./ParticleRail";

const PROJECT_RAILS: Record<string, RailNode[]> = {
  "eci-gpt": [
    { label: "35.8K Docs", color: "#ffb057", icon: "file" },
    { label: "OCR & Chunk", color: "#74a7ff", icon: "scan" },
    { label: "Chroma + FTS5", color: "#3fe0cf", icon: "db" },
    { label: "Cited < 5s", color: "#c6f24e", icon: "check" },
  ],
  "krishi-saathi": [
    { label: "EN / TE Voice", color: "#ffb057", icon: "mic" },
    { label: "CUGA Router", color: "#f2f3f5", icon: "branch" },
    { label: "12 Policies", color: "#74a7ff", icon: "shield" },
    { label: "Langfuse OK", color: "#c6f24e", icon: "check" },
  ],
  "ai-buddy": [
    { label: "Parakeet ASR", color: "#ffb057", icon: "mic" },
    { label: "ReAct Agent", color: "#f2f3f5", icon: "branch" },
    { label: "GeoJSON + RAG", color: "#3fe0cf", icon: "nav" },
    { label: "Magpie TTS", color: "#c6f24e", icon: "check" },
  ],
  "teamflow-ai": [
    { label: "6-Role RBAC", color: "#ffb057", icon: "users" },
    { label: "Demo Sandbox", color: "#74a7ff", icon: "layers" },
    { label: "Neon DB", color: "#3fe0cf", icon: "db" },
    { label: "Analytics", color: "#c6f24e", icon: "activity" },
  ],
};

export function Projects() {
  const [expandedId, setExpandedId] = useState<string>(PROJECTS[0].id);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-t border-[#26292e] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#ff3b30]">
            Selected Journeys
          </p>
          <h2 className="mt-2.5 text-[27px] font-semibold tracking-[-0.018em] text-white">
            Production Systems
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#9da3ab]">
          Live data-flow rails across each system. Click any row to inspect
          metrics, architecture stages, and deployment links.
        </p>
      </div>

      <div className="space-y-4">
        {PROJECTS.map((project, idx) => {
          const isOpen = expandedId === project.id;
          const num = String(idx + 1).padStart(2, "0");
          const railNodes = PROJECT_RAILS[project.id] ?? PROJECT_RAILS["eci-gpt"];

          return (
            <div
              key={project.id}
              className={`rounded-[3px] border transition-colors duration-150 ${
                isOpen
                  ? "border-[#363a41] bg-[#121316]"
                  : "border-[#26292e] bg-[#0a0b0d] hover:border-[#363a41]"
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? "" : project.id)}
                aria-expanded={isOpen}
                className="grid w-full items-center gap-6 p-5 text-left lg:grid-cols-12 lg:p-6"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2.5 font-mono text-xs">
                    <span className="text-[#ff3b30] tabular-nums">{num}</span>
                    <span className="text-[#363a41]">/</span>
                    <span className="text-[#9da3ab]">{project.category}</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#9da3ab]">
                    {project.subtitle}
                  </p>
                </div>

                {/* Live Canvas Particle Rail */}
                <div className="lg:col-span-6">
                  <ParticleRail nodes={railNodes} speed={0.0038 + idx * 0.0004} />
                </div>

                <div className="flex justify-end lg:col-span-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#363a41] bg-[#17191c] text-[#e8eaed]">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 border-t border-[#26292e] bg-[#0f1012] p-5 sm:p-6 lg:grid-cols-12">
                      {/* Left: Summary + Metrics */}
                      <div className="space-y-5 lg:col-span-5">
                        <p className="text-sm leading-relaxed text-[#9da3ab]">
                          {project.description}
                        </p>

                        <div className="grid grid-cols-2 gap-px border border-[#26292e] bg-[#26292e]">
                          {project.metrics.map((m) => (
                            <div key={m.label} className="bg-[#0a0b0d] p-3.5">
                              <p className="font-mono text-base font-semibold text-white tabular-nums">
                                {m.value}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#9da3ab]">
                                {m.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Engineering Breakdown + Tech + Live Link */}
                      <div className="flex flex-col justify-between lg:col-span-7">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-widest text-[#9da3ab]">
                            Engineering Breakdown
                          </p>
                          <ul className="mt-3 space-y-2.5">
                            {project.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#e8eaed]"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#ff3b30]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#26292e] pt-4">
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-[2px] border border-[#26292e] bg-[#121316] px-2.5 py-1 font-mono text-[11px] text-[#9da3ab]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-[2px] bg-[#ff3b30] px-3 py-1.5 font-mono text-xs font-semibold text-white transition-opacity hover:opacity-90"
                            >
                              <span>Open Live App</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
