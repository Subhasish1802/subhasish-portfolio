"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Database, Radio, ShieldCheck } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeading, SpotlightCard } from "./MotionPrimitives";

const CATEGORY_ICONS: Record<string, typeof Cpu> = {
  "ai-agents": Cpu,
  "rag-data": Database,
  "backend-voice": Radio,
  "quality-obs": ShieldCheck,
};

export function Skills() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const visibleCategories =
    activeTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24"
    >
      <SectionHeading
        eyebrow="Technical Stack"
        title="Tools & Frameworks for Production AI"
        description="A cohesive stack spanning agentic orchestration, hybrid graph-vector retrieval, real-time voice streaming, and typed observability."
      />

      {/* Interactive Filter Tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {[
          { id: "all", label: "All Domains" },
          ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isActive ? "text-slate-950" : "text-slate-300 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="skill-tab-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-400"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div
        className={`grid gap-5 ${
          visibleCategories.length === 1 ? "grid-cols-1" : "md:grid-cols-2"
        }`}
      >
        {visibleCategories.map((category) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Cpu;
          return (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <SpotlightCard className="h-full p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {category.label}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: idx * 0.025 }}
                      whileHover={{ y: -2, borderColor: "rgba(34,211,238,0.5)" }}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
