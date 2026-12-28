"use client";

import { SKILL_CATEGORIES } from "@/data/portfolio";

export function Skills() {
  return (
    <section
      id="skills"
      aria-label="Technical stack"
      className="mb-16 scroll-mt-16 md:mb-24 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#0f172a]/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          Stack
        </h2>
      </div>

      <div className="space-y-6">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="rounded-lg border border-slate-800/80 bg-slate-900/40 p-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-200">
                {category.label}
              </h3>
              <span className="text-xs text-slate-500">
                {category.description}
              </span>
            </div>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {category.skills.map((skill) => (
                <li key={skill}>
                  <span className="inline-flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
