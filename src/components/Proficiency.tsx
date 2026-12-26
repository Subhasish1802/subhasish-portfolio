"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";
import { DisplayLottie } from "./DisplayLottie";
import buildAnimation from "@/assets/lottie/build.json";

const TECH_STACK = [
  { Stack: "Generative AI & Hybrid RAG", progressPercentage: "94%" },
  { Stack: "Agentic AI (LangGraph / IBM CUGA)", progressPercentage: "92%" },
  { Stack: "Voice AI & Real-Time WebSockets", progressPercentage: "90%" },
  { Stack: "Backend, Observability & Full-Stack", progressPercentage: "86%" },
];

export function Proficiency() {
  const { isDark } = useTheme();

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9 }}
      className="mx-auto mt-10 w-[90%] px-2.5 py-5"
    >
      <div className="flex flex-col items-center gap-10 lg:flex-row">
        <div className="w-full flex-1">
          <h2
            className={`text-[36px] font-normal sm:text-[46px] xl:text-[56px] ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            Proficiency
          </h2>

          <div className="mt-6 space-y-6">
            {TECH_STACK.map((exp, idx) => (
              <div key={exp.Stack}>
                <p
                  className={`mb-2 text-lg font-medium ${
                    isDark ? "text-white" : "text-black"
                  }`}
                >
                  {exp.Stack}
                </p>
                <div className="meter">
                  <motion.span
                    initial={{ width: 0 }}
                    whileInView={{ width: exp.progressPercentage }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: idx * 0.12 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full flex-1">
          <DisplayLottie animationData={buildAnimation} />
        </div>
      </div>
    </motion.section>
  );
}
