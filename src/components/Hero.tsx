"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { DisplayLottie } from "./DisplayLottie";
import landingPerson from "@/assets/lottie/landingPerson.json";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  const { isDark } = useTheme();

  return (
    <motion.section
      id="greeting"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="mx-auto w-[90%] px-2.5 pt-8 pb-10"
    >
      <div className="flex flex-col items-center gap-8 lg:flex-row">
        {/* Left Greeting Text */}
        <div className="flex-1">
          <h1
            className={`text-[36px] leading-[1.1] font-bold sm:text-[50px] xl:text-[68px] ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            Hi all, I&apos;m Subhasish{" "}
            <span className="wave-emoji" aria-hidden="true">
              👋
            </span>
          </h1>

          <p
            className={`mt-6 text-[18px] leading-[1.6] sm:text-[22px] xl:text-[28px] xl:leading-[40px] ${
              isDark ? "text-white/90" : "text-[#868e96]"
            }`}
          >
            An AI Engineer who takes Generative AI solutions from idea to
            production 🚀 experienced in Hybrid RAG, Agentic Workflows
            (LangGraph &amp; IBM CUGA), and Multilingual Voice AI.
          </p>

          {/* Exact developerFolio circular social icons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://github.com/Subhasish1802"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#333] text-white transition-all hover:bg-black"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0e76a8] text-white transition-all hover:bg-black"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ea4335] text-white transition-all hover:bg-black"
            >
              <Mail className="h-5 w-5" />
            </a>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              aria-label="Phone"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#55198b] text-white transition-all hover:bg-black"
            >
              <Phone className="h-5 w-5" />
            </a>
          </div>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="main-button">
              Contact me
            </a>
            <a href="#projects" className="main-button">
              See my projects
            </a>
          </div>
        </div>

        {/* Right developerFolio Lottie Animation */}
        <div className="flex-1">
          <DisplayLottie animationData={landingPerson} />
        </div>
      </div>
    </motion.section>
  );
}
