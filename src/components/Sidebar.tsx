"use client";

import { useEffect, useState } from "react";
import { Mail, Phone, Command } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { CommandPalette } from "./CommandPalette";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "skills", label: "Stack" },
];

export function Sidebar() {
  const [activeId, setActiveId] = useState("about");
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />

      <header className="animate-blur-in lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-24">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
            <a href="#about">{PROFILE.name}</a>
          </h1>
          <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
            AI Engineer · NxtGen Cloud Technologies
          </h2>
          <p className="mt-4 max-w-xs leading-normal text-slate-400">
            I take Generative AI solutions from idea to production — Hybrid RAG,
            governed agents, and real-time Voice AI.
          </p>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="mt-6 inline-flex items-center gap-2.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300 transition-all hover:border-teal-300/50 hover:text-teal-300 active:scale-[0.97]"
          >
            <Command className="h-3.5 w-3.5 text-teal-300" />
            <span>Quick Actions</span>
            <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">
              ⌘K
            </kbd>
          </button>

          {/* Scroll-synced Navigation */}
          <nav aria-label="In-page jump links" className="nav hidden lg:block">
            <ul className="mt-12 w-max">
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="group flex items-center py-3"
                    >
                      <span
                        className={`mr-4 h-px transition-all motion-reduce:transition-none ${
                          active
                            ? "w-16 bg-slate-200"
                            : "w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200"
                        }`}
                      />
                      <span
                        className={`text-xs font-bold uppercase tracking-widest transition-colors ${
                          active
                            ? "text-slate-200"
                            : "text-slate-500 group-hover:text-slate-200"
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Social Links */}
        <ul aria-label="Social media" className="mt-8 ml-1 flex items-center gap-5">
          <li>
            <a
              href="https://github.com/Subhasish1802"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="block text-slate-400 transition-colors hover:text-slate-200"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="block text-slate-400 transition-colors hover:text-slate-200"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="block text-slate-400 transition-colors hover:text-slate-200"
            >
              <Mail className="h-6 w-6" />
            </a>
          </li>
          <li>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              aria-label="Phone"
              className="block text-slate-400 transition-colors hover:text-slate-200"
            >
              <Phone className="h-5 w-5" />
            </a>
          </li>
        </ul>
      </header>
    </>
  );
}
