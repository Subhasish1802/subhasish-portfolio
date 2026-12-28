"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  Copy,
  Check,
  Terminal,
  CornerDownLeft,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  action: () => void;
}

export function CommandPalette({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => {
        setCopied(null);
        setOpen(false);
      }, 900);
    } catch {
      setOpen(false);
    }
  };

  const jumpTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const commands: CommandItem[] = [
    {
      id: "about",
      label: "Go to About",
      hint: "Section",
      action: () => jumpTo("about"),
    },
    {
      id: "sandbox",
      label: "Open Interactive AI Architecture Sandbox",
      hint: "Live Demo",
      action: () => jumpTo("sandbox"),
    },
    {
      id: "experience",
      label: "Go to Experience & Open Source",
      hint: "Section",
      action: () => jumpTo("experience"),
    },
    {
      id: "projects",
      label: "Go to Selected Projects",
      hint: "Section",
      action: () => jumpTo("projects"),
    },
    {
      id: "certifications",
      label: "Go to Certifications (NVIDIA)",
      hint: "Section",
      action: () => jumpTo("certifications"),
    },
    {
      id: "nvidia-cert",
      label: "Open NVIDIA Agentic AI Certificate",
      hint: "External ↗",
      action: () => {
        window.open(
          "https://drive.google.com/file/d/1fOiRObLzmApP9z7P3v1hWCMGtijFee8I/view?usp=sharing",
          "_blank"
        );
        setOpen(false);
      },
    },
    {
      id: "teamflow",
      label: "Launch TeamFlow Live App",
      hint: "External ↗",
      action: () => {
        window.open("https://teamflow-ai-navy.vercel.app/", "_blank");
        setOpen(false);
      },
    },
    {
      id: "pr492",
      label: "View IBM CUGA PR #492",
      hint: "GitHub ↗",
      action: () => {
        window.open(PROFILE.prLink, "_blank");
        setOpen(false);
      },
    },
    {
      id: "email",
      label: `Copy Email (${PROFILE.email})`,
      hint: "Clipboard",
      action: () => copyText(PROFILE.email, "email"),
    },
    {
      id: "phone",
      label: `Copy Phone (${PROFILE.phone})`,
      hint: "Clipboard",
      action: () => copyText(PROFILE.phone, "phone"),
    },
  ];

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-700/80 bg-[#0f172a] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
              <Search className="h-4 w-4 text-teal-300" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none"
              />
              <kbd className="rounded border border-slate-700 bg-slate-800/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                ESC
              </kbd>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-slate-500">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-slate-300 transition-colors hover:bg-slate-800/80 hover:text-teal-300 active:scale-[0.99]"
                  >
                    <span className="flex items-center gap-2.5">
                      {item.hint === "Clipboard" ? (
                        copied === item.id ? (
                          <Check className="h-3.5 w-3.5 text-teal-300" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-slate-500" />
                        )
                      ) : item.hint.includes("↗") ? (
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
                      ) : (
                        <Terminal className="h-3.5 w-3.5 text-slate-500" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                      <span>{item.hint}</span>
                      <CornerDownLeft className="h-3 w-3" />
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
