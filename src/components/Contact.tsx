"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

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
      // Clipboard blocked
    }
  };

  return (
    <footer
      id="contact"
      className="mx-auto max-w-6xl border-t border-white/[0.09] px-5 pt-20 pb-14 sm:px-8 lg:pt-24"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-[#ff5c28]">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Let&apos;s build something{" "}
            <span className="font-serif font-normal italic text-zinc-300">
              reliable
            </span>
            .
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
            Based in {PROFILE.location}. Open to AI Engineering roles, RAG &amp;
            agentic architecture consulting, and open-source collaboration.
          </p>
        </div>

        <div className="divide-y divide-white/[0.09] border-y border-white/[0.09] lg:col-span-6">
          <div className="flex items-center justify-between gap-4 py-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-mono text-sm text-zinc-200 transition-colors hover:text-[#ff5c28]"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, "email")}
              className="inline-flex items-center gap-1.5 border border-white/10 px-2.5 py-1 font-mono text-xs text-zinc-400 transition-colors hover:border-white/30 hover:text-zinc-100"
            >
              {copiedField === "email" ? (
                <>
                  <Check className="h-3 w-3 text-[#ff5c28]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 py-4">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="font-mono text-sm text-zinc-200 transition-colors hover:text-[#ff5c28]"
            >
              {PROFILE.phone}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.phone, "phone")}
              className="inline-flex items-center gap-1.5 border border-white/10 px-2.5 py-1 font-mono text-xs text-zinc-400 transition-colors hover:border-white/30 hover:text-zinc-100"
            >
              {copiedField === "phone" ? (
                <>
                  <Check className="h-3 w-3 text-[#ff5c28]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 py-4 font-mono text-xs">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-[#ff5c28]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.prLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-[#ff5c28]"
            >
              <span>IBM CUGA PR #492</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 font-mono text-xs text-zinc-600 sm:flex-row sm:items-center">
        <span>© 2026 {PROFILE.name}</span>
        <span>{PROFILE.location}</span>
      </div>
    </footer>
  );
}
