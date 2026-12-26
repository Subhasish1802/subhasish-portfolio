import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Proficiency } from "@/components/Proficiency";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#171c28]">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Proficiency />
        <Experience />
        <Projects />
      </main>
      <Contact />
    </div>
  );
}
