"use client";

import { motion } from "framer-motion";
import { ArrowUp, MapPin } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { DisplayLottie } from "./DisplayLottie";
import emailAnimation from "@/assets/lottie/email.json";
import { PROFILE } from "@/data/portfolio";

export function Contact() {
  const { isDark } = useTheme();

  return (
    <footer id="contact" className="mx-auto mt-16 w-[90%] px-2.5 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center gap-10 lg:flex-row"
      >
        <div className="flex-1">
          <h2
            className={`text-[36px] font-normal sm:text-[46px] xl:text-[56px] ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            Reach Out to me!
          </h2>
          <p
            className={`mt-2 text-base uppercase tracking-wide ${
              isDark ? "text-white/80" : "text-[#868e96]"
            }`}
          >
            Discuss a project or just want to say hi? My Inbox is open for all.
          </p>

          <p
            className={`mt-5 text-lg font-medium ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            &ldquo;AI Engineer @ NxtGen Cloud Technologies | Generative AI, RAG
            &amp; Voice AI&rdquo;
          </p>

          <div
            className={`mt-4 flex flex-wrap items-center gap-4 text-base ${
              isDark ? "text-[#b5bfd4]" : "text-[#868e96]"
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#55198b]" />
              {PROFILE.location}
            </span>
            <span>· Open for opportunities: Yes</span>
          </div>

          <div className="mt-5 space-y-2 text-xl sm:text-2xl">
            <div>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className={`no-underline transition-colors hover:text-[#6c63ff] ${
                  isDark ? "text-white" : "text-[#868e96]"
                }`}
              >
                {PROFILE.phone}
              </a>
            </div>
            <div>
              <a
                href={`mailto:${PROFILE.email}`}
                className={`no-underline transition-colors hover:text-[#6c63ff] ${
                  isDark ? "text-white" : "text-[#868e96]"
                }`}
              >
                {PROFILE.email}
              </a>
            </div>
          </div>
        </div>

        <div className="w-full max-w-md flex-1">
          <DisplayLottie animationData={emailAnimation} />
        </div>
      </motion.div>

      <p
        className={`mt-10 text-center text-base ${
          isDark ? "text-white/80" : "text-[#868e96]"
        }`}
      >
        Made with ❤️ by {PROFILE.name}
      </p>

      {/* developerFolio TopButton */}
      <a
        href="#greeting"
        aria-label="Scroll to top"
        className="fixed right-6 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#55198b] text-white shadow-lg transition-colors hover:bg-black"
      >
        <ArrowUp className="h-5 w-5" />
      </a>
    </footer>
  );
}
