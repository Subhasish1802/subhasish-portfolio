"use client";

import { useState } from "react";
import { Menu, X, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Projects", href: "#project-1" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certifications" },
  { label: "About", href: "#details" },
  { label: "Contact", href: "#contact" },
];

export function NavRail() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop Fixed Left Vertical Rail (HamishMW signature) */}
      <aside className="fixed top-0 bottom-0 left-0 z-40 hidden w-20 flex-col items-center justify-between py-10 lg:flex">
        {/* Geometric Monogram */}
        <a
          href="#intro"
          aria-label="Subhasish Padhi Home"
          className="group flex h-10 w-10 items-center justify-center text-white transition-colors hover:text-[#00e5ff]"
        >
          <svg
            viewBox="0 0 36 36"
            fill="none"
            className="h-8 w-8"
            aria-hidden="true"
          >
            <path
              d="M6 28L18 6L30 28H6Z"
              stroke="currentColor"
              strokeWidth="2.2"
            />
            <path
              d="M12 22H24"
              stroke="#00e5ff"
              strokeWidth="2.2"
            />
          </svg>
        </a>

        {/* Vertical Rotated Nav Links */}
        <nav aria-label="Primary Navigation" className="flex flex-col items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="vertical-text relative py-1 text-[13px] font-medium tracking-wider text-[#aaaaaa] transition-colors hover:text-[#00e5ff]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Bottom Social Icons */}
        <div className="flex flex-col items-center gap-4">
          <a
            href="https://github.com/Subhasish1802"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[#888888] transition-colors hover:text-[#00e5ff]"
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
            className="text-[#888888] transition-colors hover:text-[#00e5ff]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="text-[#888888] transition-colors hover:text-[#00e5ff]"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-[#111111]/85 px-6 py-4 backdrop-blur-md lg:hidden">
        <a href="#intro" className="font-mono text-sm font-bold text-white">
          SP<span className="text-[#00e5ff]">.</span>
        </a>
        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label="Toggle menu"
          className="text-white"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-30 flex flex-col items-center justify-center gap-6 bg-[#111111]/95 backdrop-blur-md lg:hidden">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl font-semibold text-white hover:text-[#00e5ff]"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
