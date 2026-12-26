"use client";

import { motion } from "framer-motion";
import { BookMarked, GitPullRequest } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export function Projects() {
  const { isDark } = useTheme();

  return (
    <section className="mx-auto mt-10 w-[90%] px-2.5 py-5">
      {/* Open Source Projects (exact developerFolio repo-card style) */}
      <div id="opensource" className="mb-16">
        <h2
          className={`text-[36px] font-normal sm:text-[46px] xl:text-[56px] ${
            isDark ? "text-white" : "text-black"
          }`}
        >
          Open Source Projects
        </h2>

        <motion.a
          href={PROFILE.prLink}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7 }}
          className={`mt-8 block rounded-md p-6 transition-all ${
            isDark
              ? "bg-[#171c28] shadow-[0_10px_30px_-15px_rgba(255,255,255,0.2)] hover:bg-[#55198b]"
              : "bg-white shadow-[0_10px_30px_-15px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_30px_-10px_rgba(0,0,0,0.2)]"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <BookMarked
              className={`h-5 w-5 ${isDark ? "text-white" : "text-[#586069]"}`}
            />
            <span
              className={`text-xl font-bold ${
                isDark ? "text-white" : "text-[#24292e]"
              }`}
            >
              cuga-project/cuga-agent · PR #492
            </span>
          </div>
          <p
            className={`mt-3 text-base ${
              isDark ? "text-white/85" : "text-[#586069]"
            }`}
          >
            Implemented typed, ordered policy observability across LangGraph
            subgraphs, tool approval/denial, streaming, output formatting,
            multi-agent delegation, and end-to-end CugaAgent.invoke() regression
            tests.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-5 text-xs">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#3572A5]" />
              <span>Python</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <GitPullRequest className="h-3.5 w-3.5 text-emerald-400" />
              <span>Merged PR #492</span>
            </span>
          </div>
        </motion.a>
      </div>

      {/* Big Projects (exact developerFolio project-card style) */}
      <div id="projects">
        <h2
          className={`text-[36px] font-normal sm:text-[46px] xl:text-[56px] ${
            isDark ? "text-white" : "text-black"
          }`}
        >
          Big Projects
        </h2>
        <p
          className={`mt-2 text-base uppercase tracking-wide ${
            isDark ? "text-white/80" : "text-[#868e96]"
          }`}
        >
          PRODUCTION AI SYSTEMS, RAG PLATFORMS &amp; FULL-STACK APPS I HAVE BUILT
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: idx * 0.08 }}
              className={`flex flex-col justify-between rounded-[10px] border p-6 text-center transition-all ${
                isDark
                  ? "border-white/20 bg-[#171c28] shadow-[0_10px_30px_-15px_rgba(255,255,255,0.2)] hover:shadow-[0_20px_30px_-10px_rgba(255,255,255,0.25)]"
                  : "border-[#d3d3d366] bg-white shadow-[0_10px_30px_-15px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_30px_-10px_rgba(0,0,0,0.2)]"
              }`}
            >
              <div>
                <h3
                  className={`text-[22px] font-bold ${
                    isDark ? "text-white" : "text-[#262626]"
                  }`}
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#6c63ff]">
                  {project.subtitle}
                </p>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    isDark ? "text-[#b5bfd4]" : "text-[#666666]"
                  }`}
                >
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {project.metrics.map((m) => (
                    <span
                      key={m.label}
                      className={`rounded px-2.5 py-1 text-xs font-medium ${
                        isDark
                          ? "bg-white/10 text-white"
                          : "bg-[#f5f2f4] text-[#586069]"
                      }`}
                    >
                      {m.value} {m.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded bg-[#55198b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6c63ff]"
                  >
                    Visit Website
                  </a>
                )}
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className={`rounded px-2.5 py-1.5 text-xs ${
                      isDark
                        ? "bg-[#252c3f] text-[#b5bfd4]"
                        : "bg-[#f4f4f4] text-[#586069]"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
