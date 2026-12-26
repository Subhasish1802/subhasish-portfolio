"use client";

import { motion } from "framer-motion";
import { GraduationCap, ExternalLink } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

export function Experience() {
  const workItems = EXPERIENCES.filter((e) => e.type !== "education");
  const education = EXPERIENCES.find((e) => e.type === "education");

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-6 py-20 lg:py-24"
    >
      {/* Education Block (developerFolio style) */}
      {education && (
        <div className="mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Education
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="mt-8 flex flex-col gap-5 border-b border-white/15 pb-8 sm:flex-row sm:items-center"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#55198b]/30 text-[#8c43ff] ring-2 ring-[#6c63ff]/40">
              <GraduationCap className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">
                {education.organization}
              </h3>
              <p className="mt-1 text-base font-medium text-[#e2e8f0]">
                {education.role}
              </p>
              <p className="mt-1 font-mono text-sm text-[#b5bfd4]">
                {education.period} · {education.location}
              </p>
            </div>
          </motion.div>
        </div>
      )}

      {/* Work Experiences Cards */}
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Experiences
      </h2>

      <div className="mt-8 grid gap-7 md:grid-cols-2">
        {workItems.map((item, idx) => {
          const bannerGradient =
            idx === 0
              ? "from-[#55198b] to-[#6c63ff]"
              : "from-[#1e3a8a] to-[#3b82f6]";

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#1e2433] shadow-xl transition-shadow hover:shadow-2xl"
            >
              {/* Company Banner Header */}
              <div
                className={`bg-gradient-to-r ${bannerGradient} px-6 py-6 text-center`}
              >
                <h3 className="text-xl font-bold text-white">
                  {item.organization}
                </h3>
                <p className="mt-1 text-xs font-medium text-white/85">
                  {item.location}
                </p>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="text-center">
                    <h4 className="text-lg font-bold text-white">{item.role}</h4>
                    <p className="mt-1 font-mono text-xs text-[#b5bfd4]">
                      {item.period}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#b5bfd4]">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6c63ff]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {item.link && (
                  <div className="mt-6 border-t border-white/10 pt-4 text-center">
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#55198b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6c63ff]"
                    >
                      <span>{item.link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
