"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function Projects() {
  const [expandedId, setExpandedId] = useState<string>(PROJECTS[0].id);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-t border-white/[0.09] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#ff5c28]">
            Selected Work
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Production Systems
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-zinc-400">
          Select any system to inspect its retrieval architecture, policy
          contracts, and production metrics.
        </p>
      </div>

      <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
        {PROJECTS.map((project, idx) => {
          const isOpen = expandedId === project.id;
          const num = String(idx + 1).padStart(2, "0");

          return (
            <div key={project.id} className="transition-colors hover:bg-white/[0.015]">
              <button
                type="button"
                onClick={() =>
                  setExpandedId(isOpen ? "" : project.id)
                }
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-6 py-7 text-left"
              >
                <div className="grid flex-1 gap-4 md:grid-cols-12 md:items-baseline">
                  <div className="flex items-baseline gap-4 md:col-span-5">
                    <span className="font-mono text-xs text-[#ff5c28]">
                      {num}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-zinc-500">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-zinc-400 md:col-span-5">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-start gap-2 font-mono text-xs text-zinc-400 md:col-span-2 md:justify-end">
                    <span>{project.category}</span>
                  </div>
                </div>

                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 text-zinc-300 transition-colors">
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 border-t border-white/[0.06] pt-7 pb-9 lg:grid-cols-12">
                      {/* Metrics & Pipeline */}
                      <div className="space-y-6 lg:col-span-5">
                        <div className="grid grid-cols-2 gap-px border border-white/[0.09] bg-white/[0.09]">
                          {project.metrics.map((m) => (
                            <div
                              key={m.label}
                              className="bg-[#09090b] p-4"
                            >
                              <p className="font-mono text-lg font-semibold text-zinc-100">
                                {m.value}
                              </p>
                              <p className="mt-0.5 text-xs text-zinc-500">
                                {m.label}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                            Architecture Flow
                          </p>
                          <ol className="mt-3 space-y-2">
                            {project.architectureFlow.map((step, i) => (
                              <li
                                key={step}
                                className="flex items-center gap-3 border border-white/[0.08] bg-zinc-950/80 px-3.5 py-2.5 text-xs text-zinc-300"
                              >
                                <span className="font-mono text-[#ff5c28]">
                                  0{i + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      {/* Engineering Breakdown */}
                      <div className="flex flex-col justify-between lg:col-span-7">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                            Engineering Breakdown
                          </p>
                          <ul className="mt-3 space-y-3">
                            {project.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                              >
                                <span className="mt-2 h-1 w-1 shrink-0 bg-[#ff5c28]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="border border-white/10 px-2.5 py-1 font-mono text-xs text-zinc-400"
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
                              className="inline-flex items-center gap-1 border border-[#ff5c28]/40 bg-[#ff5c28]/10 px-3 py-1 font-mono text-xs text-[#ff5c28] transition-colors hover:bg-[#ff5c28] hover:text-zinc-950"
                            >
                              <span>Live App</span>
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
