"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl border-t border-white/[0.09] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="pb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-[#ff5c28]">
          Technical Stack
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100">
          Tools &amp; Infrastructure
        </h2>
      </div>

      <div className="grid gap-px border border-white/[0.09] bg-white/[0.09] sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="flex flex-col justify-between bg-[#09090b] p-6"
          >
            <div>
              <span className="font-mono text-xs text-[#ff5c28]">
                0{idx + 1}
              </span>
              <h3 className="mt-2 text-base font-semibold text-zinc-100">
                {category.label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                {category.description}
              </p>
            </div>

            <ul className="mt-6 space-y-1.5 border-t border-white/[0.07] pt-4 font-mono text-xs text-zinc-300">
              {category.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
