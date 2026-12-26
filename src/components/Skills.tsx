"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";
import { DisplayLottie } from "./DisplayLottie";
import codingPerson from "@/assets/lottie/codingPerson.json";

const SOFTWARE_SKILLS = [
  { name: "Python", icon: "🐍" },
  { name: "FastAPI", icon: "⚡" },
  { name: "LangGraph", icon: "🕸️" },
  { name: "LangChain", icon: "🔗" },
  { name: "IBM CUGA", icon: "🛡️" },
  { name: "ChromaDB", icon: "💎" },
  { name: "Neo4j", icon: "🧠" },
  { name: "SQLite FTS5", icon: "🗄️" },
  { name: "Parakeet ASR", icon: "🎙️" },
  { name: "Magpie TTS", icon: "🔊" },
  { name: "Langfuse", icon: "🔭" },
  { name: "Pydantic", icon: "📐" },
  { name: "Next.js", icon: "▲" },
  { name: "Git / GitHub", icon: "🐙" },
];

const SKILL_BULLETS = [
  "⚡ Design and ship end-to-end Hybrid RAG platforms combining ChromaDB, Neo4j, and SQLite FTS5 with reranking and strict no-answer fallbacks.",
  "⚡ Build governed multi-agent workflows using LangGraph ReAct subgraphs and IBM CUGA with typed tool contracts and Langfuse observability.",
  "⚡ Integrate real-time speech-to-speech Voice AI (Parakeet ASR & Magpie TTS) over FastAPI WebSockets for multilingual and in-car assistants.",
];

export function Skills() {
  const { isDark } = useTheme();

  return (
    <section
      id="skills"
      className="mx-auto mt-16 w-[90%] px-2.5 py-5"
    >
      <div className="flex flex-col-reverse items-center gap-10 lg:flex-row">
        {/* Left Lottie Animation */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9 }}
          className="flex-1"
        >
          <DisplayLottie animationData={codingPerson} />
        </motion.div>

        {/* Right "What I do" */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9 }}
          className="flex-1"
        >
          <h2
            className={`text-[36px] font-normal sm:text-[46px] xl:text-[56px] ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            What I do
          </h2>
          <p
            className={`mt-2 text-base uppercase tracking-wide sm:text-lg ${
              isDark ? "text-white/80" : "text-[#868e96]"
            }`}
          >
            AI ENGINEER WHO TAKES GENERATIVE AI SOLUTIONS FROM IDEA TO PRODUCTION
          </p>

          {/* Software Skills Icon Grid */}
          <ul className="mt-7 flex flex-wrap gap-5 pl-0">
            {SOFTWARE_SKILLS.map((skill) => (
              <li
                key={skill.name}
                className="flex flex-col items-center text-center transition-colors hover:text-[#645beb]"
              >
                <span className="text-3xl sm:text-4xl">{skill.icon}</span>
                <p
                  className={`mt-1.5 text-[11px] font-medium ${
                    isDark ? "text-[#b5bfd4]" : "text-[#868e96]"
                  }`}
                >
                  {skill.name}
                </p>
              </li>
            ))}
          </ul>

          {/* Skill Bullets */}
          <div className="mt-6 space-y-3">
            {SKILL_BULLETS.map((text) => (
              <p
                key={text}
                className={`text-base leading-relaxed sm:text-lg ${
                  isDark ? "text-white/85" : "text-[#868e96]"
                }`}
              >
                {text}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
