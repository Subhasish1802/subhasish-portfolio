"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:pl-36 lg:pr-16"
    >
      <div className="flex items-center gap-4">
        <span className="h-[2px] w-16 bg-[#00e5ff]" />
        <span className="font-mono text-sm font-bold uppercase tracking-widest text-[#00e5ff]">
          Experience
        </span>
      </div>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Work &amp; Open Source
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {EXPERIENCES.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="hamish-frame flex flex-col justify-between border border-white/10 bg-[#181818] p-6"
          >
            <div>
              <span className="font-mono text-xs text-[#00e5ff]">
                {item.period}
              </span>
              <h3 className="mt-2 text-xl font-bold text-white">{item.role}</h3>
              <p className="mt-1 text-sm text-[#aaaaaa]">
                {item.organization} · {item.location}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#cccccc]">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#00e5ff]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {item.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="bg-white/5 px-2 py-0.5 font-mono text-[11px] text-[#aaaaaa]"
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
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#00e5ff] hover:underline"
                >
                  <span>{item.link.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
