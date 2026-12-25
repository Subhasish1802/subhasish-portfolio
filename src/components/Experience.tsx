"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl border-t border-white/[0.09] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#ff5c28]">
            Experience &amp; Open Source
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100">
            Track Record
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Owning production AI backends end to end and contributing
            observability and testing upstream.
          </p>
        </div>

        <div className="divide-y divide-white/[0.09] lg:col-span-8">
          {EXPERIENCES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="py-8 first:pt-0 last:pb-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-zinc-100">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    <span className="text-zinc-200">{item.organization}</span>
                    <span className="mx-2 text-zinc-600">·</span>
                    <span>{item.location}</span>
                  </p>
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  {item.period}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#ff5c28]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-zinc-500">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {item.link && (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#ff5c28] transition-opacity hover:opacity-80"
                  >
                    <span>{item.link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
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
