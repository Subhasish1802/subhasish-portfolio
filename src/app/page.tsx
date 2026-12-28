import { Spotlight } from "@/components/Spotlight";
import { Sidebar } from "@/components/Sidebar";
import { ArchitectureSandbox } from "@/components/ArchitectureSandbox";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Certifications } from "@/components/Certifications";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { PROFILE } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="relative">
      <Spotlight />

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          {/* Left Sticky Sidebar */}
          <Sidebar />

          {/* Right Scrolling Content */}
          <main className="animate-blur-in pt-24 lg:w-[52%] lg:py-24">
            <section
              id="about"
              aria-label="About me"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 bg-[#0f172a]/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
                  About
                </h2>
              </div>

              <div className="space-y-4 text-slate-400">
                <p>
                  I&apos;m an{" "}
                  <span className="font-medium text-slate-200">AI Engineer</span>{" "}
                  at{" "}
                  <span className="font-medium text-slate-200">
                    NxtGen Cloud Technologies
                  </span>{" "}
                  in Bengaluru, focused on taking Generative AI solutions from
                  idea to reliable production systems.
                </p>
                <p>
                  My work spans{" "}
                  <span className="font-medium text-slate-200">
                    Hybrid RAG platforms
                  </span>{" "}
                  (scaling to 331,899 searchable units with sub-5-second cited
                  answers),{" "}
                  <span className="font-medium text-slate-200">
                    governed multi-agent workflows
                  </span>{" "}
                  using LangGraph and IBM CUGA, and{" "}
                  <span className="font-medium text-slate-200">
                    real-time speech-to-speech Voice AI
                  </span>{" "}
                  bridging Parakeet ASR and Magpie TTS over WebSockets.
                </p>
                <p>
                  I also contribute upstream to open-source AI tooling—most
                  recently implementing typed, ordered policy observability and
                  end-to-end regression tests for{" "}
                  <a
                    href={PROFILE.prLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-slate-200 underline decoration-teal-300/40 underline-offset-4 transition-colors hover:text-teal-300"
                  >
                    IBM CUGA Agent SDK (merged PR #492)
                  </a>
                  .
                </p>
              </div>

              {/* Interactive Live Architecture Sandbox */}
              <ArchitectureSandbox />
            </section>

            <Experience />
            <Projects />
            <Certifications />
            <Skills />
            <Contact />
          </main>
        </div>
      </div>
    </div>
  );
}
