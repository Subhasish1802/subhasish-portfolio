"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  ArrowUpRight,
  X,
  CheckCircle2,
  GitBranch,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { SectionHeading, SpotlightCard } from "./MotionPrimitives";

const ACCENT_STYLES: Record<
  ProjectItem["accent"],
  { badge: string; spotlight: string; borderHover: string; chip: string }
> = {
  cyan: {
    badge: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
    spotlight: "rgba(34, 211, 238, 0.16)",
    borderHover: "hover:border-cyan-400/40",
    chip: "text-cyan-300",
  },
  violet: {
    badge: "border-violet-400/30 bg-violet-500/10 text-violet-300",
    spotlight: "rgba(139, 92, 246, 0.17)",
    borderHover: "hover:border-violet-400/40",
    chip: "text-violet-300",
  },
  emerald: {
    badge: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
    spotlight: "rgba(16, 185, 129, 0.15)",
    borderHover: "hover:border-emerald-400/40",
    chip: "text-emerald-300",
  },
};

export function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24"
    >
      <SectionHeading
        eyebrow="Selected Projects"
        title="Production Systems Built End to End"
        description="Click any system below to inspect its retrieval architecture, policy orchestration, and engineering trade-offs."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {PROJECTS.map((project, idx) => {
          const style = ACCENT_STYLES[project.accent];
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="flex"
            >
              <SpotlightCard
                spotlightColor={style.spotlight}
                className={`flex w-full flex-col justify-between p-6 ${style.borderHover}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${style.badge}`}
                    >
                      <Layers className="h-3 w-3" />
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className={`mt-0.5 text-sm font-medium ${style.chip}`}>
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  {/* Metrics 2x2 */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-black/30 px-3 py-2.5"
                      >
                        <p className="font-mono text-base font-bold text-white">
                          {m.value}
                        </p>
                        <p className="text-[11px] text-slate-400">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-cyan-400/45 hover:bg-cyan-500/15"
                >
                  <span>Inspect Architecture</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Architecture Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#090e1a] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs ${ACCENT_STYLES[selected.accent].badge}`}
              >
                {selected.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-4 pr-10 text-2xl font-bold text-white"
              >
                {selected.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-300">
                {selected.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {selected.description}
              </p>

              {/* Pipeline Flow */}
              <div className="mt-6">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                  <GitBranch className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Execution Pipeline</span>
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {selected.architectureFlow.map((step, i) => (
                    <div
                      key={step}
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-slate-200"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-[10px] text-cyan-300">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Highlights */}
              <div className="mt-6">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Engineering Highlights
                </p>
                <ul className="mt-3 space-y-2.5">
                  {selected.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {selected.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
