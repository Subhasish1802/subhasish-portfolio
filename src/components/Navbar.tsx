"use client";

import { useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Overview", href: "#about" },
  { label: "Systems", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#26292e] bg-[#0a0b0d]/95 backdrop-blur-md">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-[#ff3b30]"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <a
          href="#about"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <span className="h-2 w-2 rounded-[1px] bg-[#ff3b30]" />
          <span>{PROFILE.name}</span>
          <span className="hidden font-mono text-xs font-normal text-[#9da3ab] sm:inline">
            · AI Engineer
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-[2px] px-3 py-1.5 text-[13.5px] text-[#9da3ab] transition-colors duration-150 hover:bg-[#17191c] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={PROFILE.prLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#9da3ab] transition-colors duration-150 hover:text-[#ff3b30]"
          >
            <span>PR #492</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="rounded-[2px] bg-[#ff3b30] px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-150 hover:opacity-90"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#363a41] bg-[#121316] text-[#e8eaed] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-[#26292e] bg-[#0a0b0d] md:hidden"
          >
            <div className="flex flex-col px-5 py-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#26292e] py-2.5 text-sm text-[#e8eaed] last:border-b-0"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
