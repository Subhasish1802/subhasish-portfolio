"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  GitPullRequest,
  Copy,
  Check,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SpotlightCard } from "./MotionPrimitives";

export function Contact() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked by browser permissions
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 lg:pt-20 lg:pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
      >
        <SpotlightCard
          spotlightColor="rgba(34, 211, 238, 0.16)"
          className="p-8 sm:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-cyan-300">
                Get In Touch
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Let&apos;s Build Production AI Together
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-400">
                Looking for an AI Engineer to own RAG platforms, governed
                multi-agent systems, or real-time voice AI from architecture to
                deployment? Reach out directly.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-cyan-400" />
                  {PROFILE.location}
                </span>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {/* Email Copy Card */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/35 p-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-200 hover:text-cyan-300"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {PROFILE.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, "email")}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Copy Card */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/35 p-3.5">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-200 hover:text-cyan-300"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/10 text-violet-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {PROFILE.phone}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, "phone")}
                  aria-label="Copy phone number"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* External Profile Links */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 text-cyan-300"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.prLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                >
                  <GitPullRequest className="h-4 w-4 text-violet-300" />
                  <span>CUGA PR #492</span>
                </a>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      <footer className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
        <p>
          © 2026 {PROFILE.name}. All rights reserved.
        </p>
        <p className="font-mono">
          Built with Next.js · Tailwind CSS · Framer Motion
        </p>
      </footer>
    </section>
  );
}
