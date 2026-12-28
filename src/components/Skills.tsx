"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROFILE, SKILL_CATEGORIES } from "@/data/portfolio";

export function Skills() {
  return (
    <section
      id="details"
      className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:pl-36 lg:pr-16"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Left: HamishMW Profile / About */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <div className="flex items-center gap-4">
            <span className="h-[2px] w-16 bg-[#00e5ff]" />
            <span className="font-mono text-sm font-bold uppercase tracking-widest text-[#00e5ff]">
              About
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hi there
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#cccccc]">
            I&apos;m {PROFILE.name}, an AI Engineer based in{" "}
            <span className="text-white">{PROFILE.location}</span>.{" "}
            {PROFILE.summary}
          </p>

          <p className="mt-4 text-base leading-relaxed text-[#cccccc]">
            When I&apos;m not shipping Hybrid RAG pipelines or real-time Voice
            AI bridges, I contribute policy observability and regression suites
            upstream to{" "}
            <a
              href={PROFILE.prLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00e5ff] hover:underline"
            >
              IBM CUGA Agent SDK
            </a>
            .
          </p>

          <div className="mt-8">
            <a href="#contact" className="hamish-btn">
              <span>Send me a message</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right: Technical Stack Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="hamish-frame border border-white/10 bg-[#181818] p-5"
            >
              <span className="font-mono text-xs text-[#00e5ff]">
                0{idx + 1}
              </span>
              <h3 className="mt-1 text-base font-bold text-white">
                {category.label}
              </h3>
              <p className="mt-1 text-xs text-[#888888]">
                {category.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-white/5 px-2 py-1 font-mono text-[11px] text-[#cccccc]"
                  >
                    {skill}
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
