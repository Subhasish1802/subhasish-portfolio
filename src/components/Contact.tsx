"use client";

import { useState } from "react";
import { MapPin, Mail, Phone, Copy, Check } from "lucide-react";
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
      className="mx-auto max-w-6xl border-t border-white/10 px-6 pt-16 pb-12"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Reach Out to me!
          </h2>
          <p className="mt-3 text-base uppercase tracking-wider text-[#b5bfd4]">
            Discuss an AI project or just want to say hi? My inbox is open for
            all.
          </p>

          <p className="mt-4 text-lg font-medium text-white">
            &ldquo;AI Engineer @ NxtGen Cloud Technologies · Generative AI,
            RAG &amp; Voice AI&rdquo;
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#b5bfd4]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#6c63ff]" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              Open for opportunities: Yes
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/Subhasish1802"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#24292e] text-white transition-transform hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0e76a8] text-white transition-transform hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-5">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#1e2433] p-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex min-w-0 items-center gap-3 text-sm text-white hover:text-[#8c43ff]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#6c63ff]" />
              <span className="truncate font-mono text-xs sm:text-sm">
                {PROFILE.email}
              </span>
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, "email")}
              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#171c28] px-2.5 py-1.5 font-mono text-xs text-[#b5bfd4] hover:text-white"
            >
              {copiedField === "email" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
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

          <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#1e2433] p-4">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="flex min-w-0 items-center gap-3 text-sm text-white hover:text-[#8c43ff]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#6c63ff]" />
              <span className="truncate font-mono text-xs sm:text-sm">
                {PROFILE.phone}
              </span>
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.phone, "phone")}
              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#171c28] px-2.5 py-1.5 font-mono text-xs text-[#b5bfd4] hover:text-white"
            >
              {copiedField === "phone" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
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

      <p className="mt-12 text-center text-sm text-[#b5bfd4]">
        Made with ❤️ by {PROFILE.name}
      </p>
    </footer>
  );
}
