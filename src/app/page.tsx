import { DisplacementSphere } from "@/components/DisplacementSphere";
import { NavRail } from "@/components/NavRail";
import { Intro } from "@/components/Intro";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Certifications } from "@/components/Certifications";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#111111]">
      <DisplacementSphere />
      <NavRail />
      <main>
        <Intro />
        <Projects />
        <Experience />
        <Certifications />
        <Skills />
      </main>
      <Contact />
    </div>
  );
}
