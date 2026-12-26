"use client";

import { motion } from "framer-motion";

const PROFICIENCIES = [
  { label: "Generative AI & Hybrid RAG", level: 94 },
  { label: "Agentic Workflows (LangGraph / IBM CUGA)", level: 92 },
  { label: "Voice AI & Real-Time WebSockets", level: 90 },
  { label: "Backend, Observability & Full-Stack", level: 86 },
];

export function Proficiency() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Proficiency
          </h2>

          <div className="mt-8 space-y-6">
            {PROFICIENCIES.map((item, idx) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-sm font-medium">
                  <span className="text-[#e2e8f0]">{item.label}</span>
                  <span className="font-mono text-xs text-[#b5bfd4]">
                    {item.level}%
                  </span>
                </div>
                <div className="h-4 w-full overflow-hidden rounded-full bg-[#252c3f]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.level}%` }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.9,
                      delay: idx * 0.1,
                      ease: "easeOut",
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-[#55198b] to-[#6c63ff]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="hidden lg:col-span-5 lg:block"
        >
          <div className="rounded-2xl border border-white/10 bg-[#1e2433] p-6 shadow-xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#8c43ff]">
              Production Highlights
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {[
                { val: "331,899", sub: "Searchable RAG Units" },
                { val: "< 5s", sub: "Cited Query Latency" },
                { val: "100K–500K+", sub: "Neo4j + Chroma Corpora" },
                { val: "PR #492", sub: "IBM CUGA Merged" },
              ].map((stat) => (
                <div
                  key={stat.sub}
                  className="rounded-xl bg-[#171c28] p-4"
                >
                  <p className="font-mono text-xl font-bold text-white">
                    {stat.val}
                  </p>
                  <p className="mt-1 text-xs text-[#b5bfd4]">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
