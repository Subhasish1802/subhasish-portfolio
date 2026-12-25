"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl border-t border-[#26292e] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#ff3b30]">
            Experience &amp; Open Source
          </p>
          <h2 className="mt-2.5 text-[27px] font-semibold tracking-[-0.018em] text-white">
            Track Record
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9da3ab]">
            Owning production AI backends end to end and contributing
            observability and testing upstream.
          </p>
        </div>

        <div className="divide-y divide-[#26292e] border-y border-[#26292e] lg:col-span-8">
          {EXPERIENCES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="py-7"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-[#9da3ab]">
                    <span className="text-[#e8eaed]">{item.organization}</span>
                    <span className="mx-2 text-[#363a41]">·</span>
                    <span>{item.location}</span>
                  </p>
                </div>
                <span className="font-mono text-xs text-[#9da3ab] tabular-nums">
                  {item.period}
                </span>
              </div>

              <ul className="mt-4 space-y-2">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9da3ab]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#ff3b30]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-[#9da3ab]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[2px] border border-[#26292e] bg-[#121316] px-2 py-0.5"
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
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#ff3b30] transition-opacity hover:opacity-80"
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
