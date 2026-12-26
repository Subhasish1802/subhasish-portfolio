"use client";

import { motion } from "framer-motion";

const TECH_BADGES = [
  "Python",
  "FastAPI",
  "LangGraph",
  "LangChain",
  "IBM CUGA",
  "ChromaDB",
  "Neo4j",
  "SQLite FTS5",
  "Parakeet ASR",
  "Magpie TTS",
  "Langfuse",
  "Pydantic",
  "Next.js",
  "TypeScript",
  "WebSocket",
  "Git / GitHub",
];

const CAPABILITIES = [
  "⚡ Design and ship end-to-end Hybrid RAG platforms combining ChromaDB, Neo4j, and SQLite FTS5 with reranking and strict no-answer fallbacks.",
  "⚡ Build governed multi-agent workflows using LangGraph ReAct subgraphs and IBM CUGA with typed tool contracts and Langfuse observability.",
  "⚡ Integrate real-time speech-to-speech Voice AI (Parakeet ASR & Magpie TTS) over FastAPI WebSockets for multilingual and in-car assistants.",
];

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-20 lg:py-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Animated Illustration */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="order-2 lg:order-1 lg:col-span-5"
        >
          <svg
            viewBox="0 0 380 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto h-auto w-full max-w-sm"
            aria-label="AI Architecture Nodes Illustration"
          >
            <circle cx="190" cy="160" r="130" fill="#55198b" fillOpacity="0.14" />
            {/* Connecting lines */}
            <path
              d="M95 95 L190 160 L285 95 M95 225 L190 160 L285 225"
              stroke="#36415c"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            {/* Outer nodes */}
            {[
              { cx: 95, cy: 95, label: "RAG", color: "#3fe0cf" },
              { cx: 285, cy: 95, label: "CUGA", color: "#6c63ff" },
              { cx: 95, cy: 225, label: "VOICE", color: "#ffb057" },
              { cx: 285, cy: 225, label: "API", color: "#74a7ff" },
            ].map((node, idx) => (
              <motion.g
                key={node.label}
                animate={{ y: [0, idx % 2 === 0 ? -6 : 6, 0] }}
                transition={{
                  duration: 3 + idx * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <rect
                  x={node.cx - 38}
                  y={node.cy - 24}
                  width="76"
                  height="48"
                  rx="10"
                  fill="#1e2433"
                  stroke={node.color}
                  strokeWidth="2"
                />
                <text
                  x={node.cx}
                  y={node.cy + 5}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {node.label}
                </text>
              </motion.g>
            ))}

            {/* Center hub */}
            <motion.circle
              cx="190"
              cy="160"
              r="38"
              fill="#171c28"
              stroke="#6c63ff"
              strokeWidth="3"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <text
              x="190"
              y="165"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="13"
              fontWeight="800"
              fontFamily="monospace"
            >
              LLM
            </text>
          </svg>
        </motion.div>

        {/* Right "What I do" Column */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="order-1 lg:order-2 lg:col-span-7"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What I do
          </h2>
          <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-[#b5bfd4]">
            AI Engineer who loves taking Generative AI from idea to production
          </p>

          {/* Tech Stack Badges */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {TECH_BADGES.map((tech, idx) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2, delay: idx * 0.02 }}
                whileHover={{ y: -2 }}
                className="rounded-md border border-white/10 bg-[#1e2433] px-3 py-1.5 font-mono text-xs font-medium text-[#b5bfd4] transition-colors hover:border-[#6c63ff] hover:text-white"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Lightning Capabilities */}
          <ul className="mt-7 space-y-3.5">
            {CAPABILITIES.map((line) => (
              <li
                key={line}
                className="text-base leading-relaxed text-[#b5bfd4]"
              >
                {line}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
