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
      className="mx-auto max-w-6xl border-t border-[#26292e] px-5 pt-20 pb-14 sm:px-8 lg:pt-24"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-[#ff3b30]">
            Contact
          </p>
          <h2 className="mt-2.5 text-[27px] font-semibold tracking-[-0.018em] text-white">
            Get in Touch
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9da3ab]">
            Based in {PROFILE.location}. Open to AI Engineering roles, RAG &amp;
            agentic architecture, and open-source collaboration.
          </p>
        </div>

        <div className="divide-y divide-[#26292e] border-y border-[#26292e] lg:col-span-6">
          <div className="flex items-center justify-between gap-4 py-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-mono text-sm text-[#e8eaed] transition-colors hover:text-[#ff3b30]"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, "email")}
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#363a41] bg-[#121316] px-2.5 py-1 font-mono text-xs text-[#9da3ab] transition-colors hover:border-[#ff3b30] hover:text-white"
            >
              {copiedField === "email" ? (
                <>
                  <Check className="h-3 w-3 text-[#c6f24e]" />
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
              className="font-mono text-sm text-[#e8eaed] transition-colors hover:text-[#ff3b30]"
            >
              {PROFILE.phone}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.phone, "phone")}
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#363a41] bg-[#121316] px-2.5 py-1 font-mono text-xs text-[#9da3ab] transition-colors hover:border-[#ff3b30] hover:text-white"
            >
              {copiedField === "phone" ? (
                <>
                  <Check className="h-3 w-3 text-[#c6f24e]" />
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
              className="inline-flex items-center gap-1 text-[#e8eaed] transition-colors hover:text-[#ff3b30]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.prLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#e8eaed] transition-colors hover:text-[#ff3b30]"
            >
              <span>IBM CUGA PR #492</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-[#26292e] pt-6 font-mono text-xs text-[#9da3ab] sm:flex-row sm:items-center">
        <span>© 2026 {PROFILE.name}</span>
        <span>{PROFILE.location}</span>
      </div>
    </footer>
  );
}
