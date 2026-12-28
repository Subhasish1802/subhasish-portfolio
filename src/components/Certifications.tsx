"use client";

import { ArrowUpRight, Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-label="Certifications"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#0f172a]/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          Certifications
        </h2>
      </div>

      <ol className="group/list space-y-10">
        {CERTIFICATIONS.map((cert) => (
          <li key={cert.id}>
            <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />

              <header className="z-10 mt-1 font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                <div>{cert.issueDate}</div>
                <div className="mt-1 text-teal-300">{cert.issuer}</div>
              </header>

              <div className="z-10 sm:col-span-6">
                <h3>
                  <a
                    href={cert.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-baseline text-base leading-tight font-medium text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                  >
                    <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                    <span>
                      <Award className="mr-1.5 inline-block h-4 w-4 -translate-y-0.5 text-teal-300" />
                      {cert.title}
                      <ArrowUpRight className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 motion-reduce:transition-none" />
                    </span>
                  </a>
                </h3>

                <p className="mt-1.5 font-mono text-xs text-slate-400">
                  {cert.type} · ID:{" "}
                  <span className="text-slate-300">{cert.credentialId}</span>
                </p>

                <div className="relative z-20 mt-3 flex flex-wrap items-center gap-4 text-xs">
                  <a
                    href={cert.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-slate-300 underline decoration-teal-300/40 underline-offset-4 transition-colors hover:text-teal-300"
                  >
                    View Certificate PDF ↗
                  </a>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-slate-400 transition-colors hover:text-teal-300"
                  >
                    Verify on NVIDIA ↗
                  </a>
                </div>

                <ul
                  aria-label="Topics covered"
                  className="mt-4 flex flex-wrap gap-1.5"
                >
                  {cert.tags.map((tag) => (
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
