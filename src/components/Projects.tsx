"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, CheckCircle2 } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

export function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section className="relative z-10 space-y-28 px-6 py-24 lg:space-y-36 lg:pl-36 lg:pr-16">
      {PROJECTS.map((project, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const alternate = idx % 2 === 1;

        return (
          <div
            key={project.id}
            id={`project-${idx + 1}`}
            className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12"
          >
            {/* Text & Index Column */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className={`lg:col-span-5 ${alternate ? "lg:order-2" : "lg:order-1"}`}
            >
              {/* —— 01 Divider */}
              <div className="flex items-center gap-4">
                <span className="h-[2px] w-16 bg-[#00e5ff]" />
                <span className="font-mono text-sm font-bold text-[#00e5ff]">
                  {num}
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-1.5 font-mono text-xs uppercase tracking-wider text-[#888888]">
                {project.subtitle}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#cccccc]">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hamish-btn"
                  >
                    <span>View website</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="hamish-btn"
                  >
                    <span>View architecture</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}

                {project.liveUrl && (
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="hamish-btn-ghost"
                  >
                    <span>Architecture</span>
                  </button>
                )}
              </div>
            </motion.div>

            {/* Angled System Preview Frame */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className={`lg:col-span-7 ${alternate ? "lg:order-1" : "lg:order-2"}`}
            >
              <div className="hamish-frame border border-white/10 bg-[#181818] p-6 shadow-2xl sm:p-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs text-[#888888]">
                  <span>
                    SYSTEM_{num} {"//"} {project.category.toUpperCase()}
                  </span>
                  <span className="text-[#00e5ff]">PRODUCTION</span>
                </div>

                {/* Metrics 2x2 */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="border border-white/10 bg-[#111111] p-3"
                    >
                      <p className="font-mono text-lg font-bold text-white">
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#888888]">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Pipeline Flow */}
                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  {project.architectureFlow.map((step, i) => (
                    <div
                      key={step}
                      className="flex items-center gap-2.5 border border-white/10 bg-[#111111]/80 px-3 py-2.5 font-mono text-xs text-[#cccccc]"
                    >
                      <span className="text-[#00e5ff]">0{i + 1}</span>
                      <span className="truncate">{step}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#cccccc]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        );
      })}

      {/* Architecture Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="hamish-frame relative max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#161616] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 text-[#888888] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="font-mono text-xs text-[#00e5ff]">
                {selected.category}
              </span>
              <h3 className="mt-2 text-2xl font-bold text-white">
                {selected.title}
              </h3>
              <p className="mt-1 text-sm text-[#aaaaaa]">{selected.subtitle}</p>

              <ul className="mt-6 space-y-3">
                {selected.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#cccccc]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00e5ff]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
