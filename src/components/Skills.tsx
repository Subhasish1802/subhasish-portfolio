"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl border-t border-[#26292e] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="pb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-[#ff3b30]">
          Technical Stack
        </p>
        <h2 className="mt-2.5 text-[27px] font-semibold tracking-[-0.018em] text-white">
          Tools &amp; Infrastructure
        </h2>
      </div>

      <div className="grid gap-px border border-[#26292e] bg-[#26292e] sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="flex flex-col justify-between bg-[#0a0b0d] p-6"
          >
            <div>
              <span className="font-mono text-xs text-[#ff3b30] tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="mt-2 text-base font-semibold text-white">
                {category.label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9da3ab]">
                {category.description}
              </p>
            </div>

            <ul className="mt-6 space-y-1.5 border-t border-[#26292e] pt-4 font-mono text-xs text-[#e8eaed]">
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
