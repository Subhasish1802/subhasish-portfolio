"use client";

import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      aria-label="Work experience"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#0f172a]/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          Experience
        </h2>
      </div>

      <ol className="group/list space-y-12">
        {EXPERIENCES.map((item) => (
          <li key={item.id}>
            <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              {/* Hover card backdrop (Brittany Chiang signature) */}
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />

              <header className="z-10 mt-1 mb-2 font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                {item.period}
              </header>

              <div className="z-10 sm:col-span-6">
                <h3 className="leading-snug font-medium text-slate-200">
                  {item.link ? (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-baseline text-base leading-tight font-medium text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                    >
                      <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                      <span>
                        {item.role} ·{" "}
                        <span className="inline-block">
                          {item.organization}
                          <ArrowUpRight className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 motion-reduce:transition-none" />
                        </span>
                      </span>
                    </a>
                  ) : (
                    <span className="text-base leading-tight font-medium text-slate-200">
                      {item.role} · {item.organization}
                    </span>
                  )}
                </h3>

                <p className="mt-1 font-mono text-xs text-slate-500">
                  {item.location}
                </p>

                <ul className="mt-3 space-y-2 text-sm leading-normal text-slate-400">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <ul
                  aria-label="Technologies used"
                  className="mt-4 flex flex-wrap gap-1.5"
                >
                  {item.tags.map((tag) => (
                    <li key={tag}>
                      <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs leading-5 font-medium text-teal-300">
                        {tag}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
