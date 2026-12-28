"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrambleText } from "./ScrambleText";

const DISCIPLINES = ["Hybrid RAG", "Agentic AI", "Voice AI", "Full-Stack"];

export function Intro() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % DISCIPLINES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="intro"
      className="relative z-10 flex min-h-[100svh] flex-col justify-center px-6 lg:pl-36 lg:pr-16"
    >
      <div className="max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-sm font-medium uppercase tracking-[0.28em] text-[#aaaaaa] sm:text-base"
        >
          <ScrambleText text="SUBHASISH PADHI" />
        </motion.h1>

        <div className="mt-5">
          <div className="flex flex-wrap items-center gap-5 sm:gap-8">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-[5.5rem] lg:leading-none"
            >
              AI Engineer
            </motion.span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="hidden h-[2px] flex-1 origin-left bg-white/30 sm:block"
            />
          </div>

          <div className="relative mt-2 h-16 overflow-hidden sm:h-24 lg:h-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={DISCIPLINES[idx]}
                initial={{ y: 36, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -36, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className="flex items-center gap-3 text-4xl font-bold tracking-tight text-white sm:text-7xl lg:text-[5.5rem] lg:leading-none"
              >
                <span className="text-[#00e5ff]">+</span>
                <span>{DISCIPLINES[idx]}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* HamishMW Scroll Indicator Pill */}
      <a
        href="#project-1"
        aria-label="Scroll to projects"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 transition-opacity hover:opacity-80"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/50 pt-2">
          <span className="animate-scroll-wheel h-2 w-1 rounded-full bg-[#00e5ff]" />
        </div>
      </a>
    </section>
  );
}
