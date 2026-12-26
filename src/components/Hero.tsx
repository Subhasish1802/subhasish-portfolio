"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="greeting"
      className="mx-auto max-w-6xl px-6 pt-16 pb-20 lg:pt-24 lg:pb-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Greeting Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.15]">
            Hi all, I&apos;m Subhasish{" "}
            <motion.span
              aria-hidden="true"
              className="inline-block origin-[70%_70%]"
              animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                repeatDelay: 1.6,
                ease: "easeInOut",
              }}
            >
              👋
            </motion.span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-[#b5bfd4] sm:text-xl">
            A passionate{" "}
            <span className="font-semibold text-white">AI Engineer</span>{" "}
            taking Generative AI solutions from idea to production — experienced
            in{" "}
            <span className="text-white">
              Hybrid RAG, Agentic Workflows (LangGraph &amp; IBM CUGA), and
              Multilingual Voice AI
            </span>
            .
          </p>

          {/* Circular Social Buttons (developerFolio signature) */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="https://github.com/Subhasish1802"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#24292e] text-white transition-transform hover:-translate-y-1 hover:bg-[#333a42]"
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
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0e76a8] text-white transition-transform hover:-translate-y-1 hover:brightness-110"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ea4335] text-white transition-transform hover:-translate-y-1 hover:brightness-110"
            >
              <Mail className="h-5 w-5" />
            </a>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              aria-label="Phone"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#55198b] text-white transition-transform hover:-translate-y-1 hover:bg-[#6c63ff]"
            >
              <Phone className="h-5 w-5" />
            </a>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-md bg-[#55198b] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#6c63ff]"
            >
              Contact Me
            </a>
            <a
              href="#projects"
              className="rounded-md border border-[#6c63ff] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-[#6c63ff]/15"
            >
              See My Projects
            </a>
          </div>
        </motion.div>

        {/* Right Animated Illustration Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md">
            <svg
              viewBox="0 0 420 360"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-auto w-full drop-shadow-2xl"
              aria-label="Animated AI Engineering Workspace Illustration"
            >
              {/* Soft background aura */}
              <circle cx="210" cy="180" r="150" fill="#6c63ff" fillOpacity="0.12" />
              <circle cx="265" cy="130" r="95" fill="#55198b" fillOpacity="0.16" />

              {/* Main Monitor / IDE Card */}
              <rect
                x="45"
                y="65"
                width="330"
                height="220"
                rx="14"
                fill="#1e2433"
                stroke="#36415c"
                strokeWidth="2"
              />
              {/* Top window bar */}
              <rect x="45" y="65" width="330" height="32" rx="14" fill="#252c3f" />
              <circle cx="70" cy="81" r="5" fill="#ff5f56" />
              <circle cx="88" cy="81" r="5" fill="#ffbd2e" />
              <circle cx="106" cy="81" r="5" fill="#27c93f" />

              {/* Animated code / agent lines */}
              <motion.rect
                x="70"
                y="118"
                height="10"
                rx="5"
                fill="#6c63ff"
                animate={{ width: [90, 150, 90] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.rect
                x="70"
                y="142"
                height="10"
                rx="5"
                fill="#3fe0cf"
                animate={{ width: [180, 120, 180] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.rect
                x="70"
                y="166"
                height="10"
                rx="5"
                fill="#b5bfd4"
                fillOpacity="0.5"
                animate={{ width: [130, 210, 130] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.rect
                x="70"
                y="190"
                height="10"
                rx="5"
                fill="#ffb057"
                animate={{ width: [160, 100, 160] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Floating Agent Node Card */}
              <motion.g
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect
                  x="235"
                  y="195"
                  width="150"
                  height="95"
                  rx="12"
                  fill="#171c28"
                  stroke="#6c63ff"
                  strokeWidth="2"
                />
                <circle cx="262" cy="224" r="10" fill="#6c63ff" fillOpacity="0.25" />
                <circle cx="262" cy="224" r="5" fill="#6c63ff" />
                <rect x="282" y="218" width="80" height="8" rx="4" fill="#ffffff" />
                <rect x="282" y="232" width="54" height="6" rx="3" fill="#b5bfd4" fillOpacity="0.6" />
                <rect x="252" y="256" width="115" height="14" rx="4" fill="#252c3f" />
                <motion.rect
                  x="252"
                  y="256"
                  height="14"
                  rx="4"
                  fill="#3fe0cf"
                  animate={{ width: [35, 115, 35] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.g>

              {/* Floating Voice Wave Badge */}
              <motion.g
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect
                  x="24"
                  y="220"
                  width="124"
                  height="52"
                  rx="10"
                  fill="#171c28"
                  stroke="#3fe0cf"
                  strokeWidth="1.5"
                />
                {[0, 1, 2, 3, 4, 5].map((bar) => (
                  <motion.rect
                    key={bar}
                    x={44 + bar * 14}
                    y={236}
                    width="6"
                    rx="3"
                    fill="#3fe0cf"
                    animate={{
                      height: [10, 22, 10],
                      y: [241, 235, 241],
                    }}
                    transition={{
                      duration: 1.1,
                      delay: bar * 0.14,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.g>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
