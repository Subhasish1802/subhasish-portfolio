"use client";

import { motion } from "framer-motion";
import { Award, ArrowRight } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative z-10 mx-auto max-w-6xl px-6 py-16 lg:pl-36 lg:pr-16"
    >
      <div className="flex items-center gap-4">
        <span className="h-[2px] w-16 bg-[#00e5ff]" />
        <span className="font-mono text-sm font-bold uppercase tracking-widest text-[#00e5ff]">
          Certifications
        </span>
      </div>

      <div className="mt-8 space-y-6">
        {CERTIFICATIONS.map((cert) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="hamish-frame flex flex-col justify-between gap-6 border border-white/10 bg-[#181818] p-6 sm:p-8 lg:flex-row lg:items-center"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#00e5ff]">
                <Award className="h-4 w-4" />
                <span>
                  {cert.issuer} · {cert.type} · {cert.issueDate}
                </span>
              </div>
              <h3 className="mt-2 text-2xl font-bold text-white">
                {cert.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#888888]">
                Certification ID: {cert.credentialId}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {cert.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#cccccc]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={cert.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hamish-btn"
              >
                <span>View Certificate</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hamish-btn-ghost"
              >
                <span>Verify NVIDIA</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
