"use client";

import { motion } from "framer-motion";
import { Briefcase, GitPullRequest, GraduationCap, ExternalLink } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { SectionHeading, SpotlightCard } from "./MotionPrimitives";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24"
    >
      <SectionHeading
        eyebrow="Experience & Open Source"
        title="Shipping Production AI & Upstream Tooling"
        description="From enterprise RAG and real-time voice bridges at NxtGen Cloud Technologies to merged policy-observability features in IBM's CUGA Agent SDK."
      />

      <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-[2px] before:bg-gradient-to-b before:from-cyan-400/60 before:via-violet-500/40 before:to-transparent md:before:left-6">
        {EXPERIENCES.map((item, idx) => {
          const Icon =
            item.type === "work"
              ? Briefcase
              : item.type === "opensource"
                ? GitPullRequest
                : GraduationCap;

          const iconColor =
            item.type === "work"
              ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.28)]"
              : item.type === "opensource"
                ? "border-violet-400/50 bg-violet-500/15 text-violet-300 shadow-[0_0_18px_rgba(139,92,246,0.28)]"
                : "border-emerald-400/50 bg-emerald-500/15 text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.24)]";

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-12 md:pl-16"
            >
              {/* Timeline icon node */}
              <div
                className={`absolute top-5 left-0 flex h-10 w-10 items-center justify-center rounded-xl border backdrop-blur-md md:h-12 md:w-12 ${iconColor}`}
              >
                <Icon className="h-4 w-4 md:h-5 md:w-5" />
              </div>

              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.role}</h3>
                    <p className="mt-0.5 text-sm font-medium text-cyan-300">
                      {item.organization}
                      <span className="text-slate-500"> · </span>
                      <span className="text-slate-400">{item.location}</span>
                    </p>
                  </div>

                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300">
                    {item.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/35 bg-violet-500/15 px-3 py-1.5 text-xs font-semibold text-violet-200 transition-colors hover:border-violet-400/60 hover:bg-violet-500/25"
                    >
                      <span>{item.link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
