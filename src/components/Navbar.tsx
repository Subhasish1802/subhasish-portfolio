"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const NAV_LINKS = [
  { label: "Skills", href: "#skills" },
  { label: "Work Experiences", href: "#experience" },
  { label: "Open Source", href: "#opensource" },
  { label: "Projects", href: "#projects" },
  { label: "Contact Me", href: "#contact" },
];

export function Navbar() {
  const { isDark, changeTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        isDark ? "bg-[#171c28] text-white" : "bg-white text-black"
      }`}
    >
      <div className="mx-auto flex max-w-[90%] items-center justify-between py-4">
        <a href="#greeting" className="text-xl no-underline">
          <span className="text-[#868e96]">&lt;</span>
          <span
            className={`logo-name text-[1.45rem] ${
              isDark ? "text-white" : "text-[#55198b]"
            }`}
          >
            Subhasish Padhi
          </span>
          <span className="text-[#868e96]">/&gt;</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-4 py-2.5 text-[15px] transition-colors ${
                isDark
                  ? "text-white hover:bg-[#55198b]"
                  : "text-black hover:bg-[#f4f4f4]"
              }`}
            >
              {item.label}
            </a>
          ))}

          {/* Exact developerFolio ToggleSwitch */}
          <button
            type="button"
            onClick={changeTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="ml-3 flex h-[28px] w-[54px] items-center rounded-full bg-[#ccc] p-1 transition-colors"
            style={{ backgroundColor: isDark ? "#2196f3" : "#ccc" }}
          >
            <span
              className={`flex h-[20px] w-[20px] items-center justify-center rounded-full bg-white text-[11px] shadow transition-transform ${
                isDark ? "translate-x-[26px]" : "translate-x-0"
              }`}
            >
              {isDark ? "🌙" : "☀️"}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-label="Toggle menu"
          className="flex h-9 w-9 items-center justify-center lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div
          className={`border-t px-6 py-4 lg:hidden ${
            isDark ? "border-white/10 bg-[#171c28]" : "border-black/10 bg-white"
          }`}
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-base"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={changeTheme}
              className="mt-2 w-fit rounded-md border px-3 py-1.5 text-xs"
            >
              {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
