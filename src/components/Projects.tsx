"use client";

import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ScrambleText } from "./ScrambleText";

export function Projects() {
  return (
    <section
      id="projects"
      aria-label="Selected projects"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#0f172a]/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          Projects
        </h2>
      </div>

      <ul className="group/list space-y-12">
        {PROJECTS.map((project, idx) => (
          <li key={project.id}>
            <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />

              {/* Left 2 cols: Index + Key Metrics */}
              <div className="z-10 sm:col-span-2">
                <span className="font-mono text-xs font-semibold text-teal-300">
                  0{idx + 1} / {project.category}
                </span>
                <div className="mt-2 space-y-1 font-mono text-[11px] text-slate-500">
                  {project.metrics.slice(0, 3).map((m) => (
                    <div key={m.label}>
                      <span className="text-slate-300">{m.value}</span>{" "}
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 6 cols: Scramble Title, Description, Highlights, Pills */}
              <div className="z-10 sm:col-span-6">
                <h3>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-baseline text-base leading-tight font-medium text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                    >
                      <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                      <span>
                        <ScrambleText text={project.title} />
                        <ArrowUpRight className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 motion-reduce:transition-none" />
                      </span>
                    </a>
                  ) : (
                    <span className="text-base leading-tight font-medium text-slate-200 group-hover:text-teal-300">
                      <ScrambleText text={project.title} />
                    </span>
                  )}
                </h3>

                <p className="mt-1 font-mono text-xs text-slate-400">
                  {project.subtitle}
                </p>

                <p className="mt-2 text-sm leading-normal text-slate-400">
                  {project.description}
                </p>

                <ul
                  aria-label="Technologies used"
                  className="mt-3 flex flex-wrap gap-1.5"
                >
                  {project.techStack.map((tech) => (
                    <li key={tech}>
                      <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs leading-5 font-medium text-teal-300">
                        {tech}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
