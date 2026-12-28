"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${PROFILE.email}`}
          className="font-medium text-slate-300 transition-colors hover:text-teal-300"
        >
          {PROFILE.email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-800/70 px-2 py-0.5 font-mono text-[11px] text-slate-300 transition-all hover:border-teal-300/50 hover:text-teal-300 active:scale-[0.97]"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-teal-300" />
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

      <p className="mt-4 leading-relaxed">
        {PROFILE.location} · {PROFILE.phone}. Built with Next.js, Tailwind CSS,
        and Framer Motion. Press{" "}
        <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
          ⌘K
        </kbd>{" "}
        anytime to navigate.
      </p>
    </footer>
  );
}
