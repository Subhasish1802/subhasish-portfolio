"use client";

import { motion } from "framer-motion";
import { GitPullRequest, ExternalLink, FolderGit2 } from "lucide-react";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      {/* Open Source Highlight (developerFolio style) */}
      <div id="opensource" className="mb-20">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Open Source Contributions
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          whileHover={{ y: -3 }}
          className="mt-8 rounded-xl border border-white/10 bg-[#1e2433] p-6 shadow-xl sm:p-7"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#6c63ff]/20 text-[#8c43ff]">
                <GitPullRequest className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  cuga-project/cuga-agent · PR #492 (Merged)
                </h3>
                <p className="text-xs text-[#b5bfd4]">
                  IBM CUGA Agent SDK — Policy Observability &amp; Regression Tests
                </p>
              </div>
            </div>

            <a
              href={PROFILE.prLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#55198b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6c63ff]"
            >
              <span>View PR #492</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#b5bfd4]">
            Implemented typed, ordered policy observability across LangGraph
            subgraphs, tool approval/denial, streaming, output formatting, and
            multi-agent delegation, alongside end-to-end{" "}
            <code className="rounded bg-[#171c28] px-1.5 py-0.5 font-mono text-xs text-white">
              CugaAgent.invoke()
            </code>{" "}
            regression tests.
          </p>
        </motion.div>
      </div>

      {/* Big Projects Grid */}
      <div id="projects">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Big Projects
        </h2>
        <p className="mt-2 text-sm uppercase tracking-wider text-[#b5bfd4]">
          Production RAG, Governed Agents, Voice AI &amp; Full-Stack Workspaces
        </p>

        <div className="mt-8 grid gap-7 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#1e2433] p-6 shadow-xl transition-colors hover:border-[#6c63ff]/60"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <FolderGit2 className="h-5 w-5 text-[#6c63ff]" />
                    <h3 className="text-xl font-bold text-white">
                      {project.title}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#6c63ff]/20 px-2.5 py-1 font-mono text-[11px] font-medium text-[#b5bfd4]">
                    {project.category}
                  </span>
                </div>

                <p className="mt-1 text-sm font-medium text-[#8c43ff]">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#b5bfd4]">
                  {project.description}
                </p>

                {/* Key Metrics */}
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg bg-[#171c28] px-3 py-2"
                    >
                      <p className="font-mono text-sm font-bold text-white">
                        {m.value}
                      </p>
                      <p className="text-[11px] text-[#b5bfd4]">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#171c28] px-2 py-1 font-mono text-[11px] text-[#b5bfd4]"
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
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#55198b] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#6c63ff]"
                  >
                    <span>Visit Website</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
