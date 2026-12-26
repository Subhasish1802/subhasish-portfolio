"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { EXPERIENCES } from "@/data/portfolio";

export function Experience() {
  const { isDark } = useTheme();
  const workItems = EXPERIENCES.filter((e) => e.type !== "education");
  const education = EXPERIENCES.find((e) => e.type === "education");

  return (
    <section id="experience" className="mx-auto mt-10 w-[90%] px-2.5 py-5">
      {/* Education (exact developerFolio style) */}
      {education && (
        <div className="mb-16">
          <h2
            className={`text-[36px] font-normal sm:text-[46px] xl:text-[56px] ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            Education
          </h2>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="mt-8 flex flex-col items-start gap-6 border-b-2 border-[#d3d3d366] pb-6 sm:flex-row sm:items-center"
          >
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#55198b] text-white shadow-lg">
              <GraduationCap className="h-10 w-10" />
            </div>
            <div>
              <h3
                className={`text-2xl font-bold ${
                  isDark ? "text-white" : "text-black"
                }`}
              >
                {education.organization}
              </h3>
              <p
                className={`mt-1 text-lg font-semibold ${
                  isDark ? "text-white/90" : "text-black"
                }`}
              >
                {education.role}
              </p>
              <p
                className={`mt-1 text-base ${
                  isDark ? "text-white/75" : "text-[#868e96]"
                }`}
              >
                {education.period} · {education.location}
              </p>
            </div>
          </motion.div>
        </div>
      )}

      {/* Work Experiences (exact developerFolio card with blurred banner + round badge) */}
      <h2
        className={`text-[36px] font-normal sm:text-[46px] xl:text-[56px] ${
          isDark ? "text-white" : "text-black"
        }`}
      >
        Experiences
      </h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {workItems.map((card, idx) => {
          const bannerColor = idx === 0 ? "#55198b" : "#0e76a8";
          const monogram = idx === 0 ? "NG" : "IBM";

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className={`relative overflow-hidden rounded-[10px] border transition-shadow hover:shadow-2xl ${
                isDark
                  ? "border-white/20 bg-[#171c28] shadow-[0_10px_30px_-15px_rgba(255,255,255,0.2)]"
                  : "border-[#d3d3d366] bg-white shadow-[0_10px_30px_-15px_rgba(0,0,0,0.2)]"
              }`}
            >
              {/* Banner */}
              <div
                className="relative flex h-[11rem] items-center justify-center"
                style={{ backgroundColor: bannerColor }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20" />
                <h3 className="relative z-10 px-4 text-center text-2xl font-bold text-white">
                  {card.organization}
                </h3>

                {/* Overlapping circular logo */}
                <div className="absolute -bottom-11 left-1/2 flex h-24 w-24 -translate-x-1/2 items-center justify-center rounded-full bg-white text-xl font-extrabold text-[#55198b] shadow-[0_0.5rem_1rem_rgba(0,0,0,0.3)]">
                  {monogram}
                </div>
              </div>

              {/* Card Body */}
              <div className="px-6 pt-16 pb-6">
                <h4
                  className={`text-center text-xl font-bold ${
                    isDark ? "text-white" : "text-[#262626]"
                  }`}
                >
                  {card.role}
                </h4>
                <p
                  className={`mt-1 text-center text-base font-semibold ${
                    isDark ? "text-white/80" : "text-[#262626]"
                  }`}
                >
                  {card.period}
                </p>
                <p
                  className={`mt-3 text-center text-sm ${
                    isDark ? "text-[#b5bfd4]" : "text-[#868e96]"
                  }`}
                >
                  {card.summary}
                </p>

                <ul
                  className={`mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed ${
                    isDark ? "text-white/85" : "text-[#868e96]"
                  }`}
                >
                  {card.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {card.link && (
                  <div className="mt-6 text-center">
                    <a
                      href={card.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="main-button"
                    >
                      {card.link.label}
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
