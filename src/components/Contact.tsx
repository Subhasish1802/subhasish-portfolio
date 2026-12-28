"use client";

import { useState } from "react";
import { Copy, Check, ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Contact() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 mx-auto max-w-6xl border-t border-white/10 px-6 pt-20 pb-16 lg:pl-36 lg:pr-16"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-4">
            <span className="h-[2px] w-16 bg-[#00e5ff]" />
            <span className="font-mono text-sm font-bold uppercase tracking-widest text-[#00e5ff]">
              Say Hello
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s build together
          </h2>
          <p className="mt-3 text-base text-[#aaaaaa]">
            {PROFILE.location} · Open to AI Engineering roles and collaborations.
          </p>
          <div className="mt-6">
            <a href={`mailto:${PROFILE.email}`} className="hamish-btn">
              <span>Email {PROFILE.name}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-6">
          <div className="flex items-center justify-between border border-white/10 bg-[#181818] px-4 py-3.5">
            <span className="font-mono text-xs text-white sm:text-sm">
              {PROFILE.email}
            </span>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, "email")}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00e5ff] hover:underline"
            >
              {copied === "email" ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between border border-white/10 bg-[#181818] px-4 py-3.5">
            <span className="font-mono text-xs text-white sm:text-sm">
              {PROFILE.phone}
            </span>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.phone, "phone")}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00e5ff] hover:underline"
            >
              {copied === "phone" ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 font-mono text-xs text-[#777777] sm:flex-row">
        <span>© 2026 {PROFILE.name}</span>
        <span>Crafted in Bengaluru, IN</span>
      </div>
    </footer>
  );
}
