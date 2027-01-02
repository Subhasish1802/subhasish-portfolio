import eciScreen from '~/assets/eci-gpt-screen.jpg';
import teamflowScreen from '~/assets/teamflow-screen.jpg';
import krishiScreen from '~/assets/krishi-voice-screen.svg';
import aibuddyScreen from '~/assets/aibuddy-ev-screen.svg';
import nvidiaCertScreen from '~/assets/nvidia-cert-screen.svg';
import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Experience } from './experience';
import { Profile } from './profile';
import { ProjectSummary } from './project-summary';
import { useEffect, useRef, useState } from 'react';
import config from '~/config.json';
import styles from './home.module.css';

export const links = () => {
  return [
    {
      rel: 'prefetch',
      href: '/draco/draco_wasm_wrapper.js',
      as: 'script',
      type: 'text/javascript',
      importance: 'low',
    },
    {
      rel: 'prefetch',
      href: '/draco/draco_decoder.wasm',
      as: 'fetch',
      type: 'application/wasm',
      importance: 'low',
    },
  ];
};

export const meta = () => {
  return baseMeta({
    title: 'AI Engineer + Developer',
    description: `Portfolio of ${config.name} — AI Engineer taking Generative AI solutions from idea to production: Hybrid RAG, LangGraph & IBM CUGA Agentic Systems, and Voice AI.`,
  });
};

export const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const projectOne = useRef();
  const projectTwo = useRef();
  const projectThree = useRef();
  const projectFour = useRef();
  const experience = useRef();
  const details = useRef();

  useEffect(() => {
    const sections = [intro, projectOne, projectTwo, projectThree, projectFour, experience, details];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            if (visibleSections.includes(section)) return;
            setVisibleSections(prevSections => [...prevSections, section]);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      if (section.current) sectionObserver.observe(section.current);
    });

    if (intro.current) indicatorObserver.observe(intro.current);

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, [visibleSections]);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      <ProjectSummary
        id="project-1"
        sectionRef={projectOne}
        visible={visibleSections.includes(projectOne.current)}
        index={1}
        title="ECI Knowledge Platform (ECI-GPT)"
        description="Enterprise hybrid RAG platform built end to end for 20 Election Commission officials — 331,899 searchable units across 23,207 document versions with sub-5s source-cited answers."
        buttonText="View case study"
        buttonLink="/projects/eci-gpt"
        model={{
          type: 'laptop',
          alt: 'ECI-GPT Hybrid RAG Platform',
          textures: [
            {
              srcSet: `${eciScreen} 1280w`,
              placeholder: eciScreen,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-2"
        alternate
        sectionRef={projectTwo}
        visible={visibleSections.includes(projectTwo.current)}
        index={2}
        title="Krishi Saathi & AI Buddy"
        description="Governed English/Telugu agricultural AI assistant using IBM CUGA (12 policies, 5 typed contracts) and an in-car voice-first EV assistant with Parakeet ASR, Magpie TTS & MapmyIndia GeoJSON."
        buttonText="View case study"
        buttonLink="/projects/krishi-saathi"
        model={{
          type: 'phone',
          alt: 'Krishi Saathi and AI Buddy Voice Assistants',
          textures: [
            {
              srcSet: `${krishiScreen} 375w`,
              placeholder: krishiScreen,
            },
            {
              srcSet: `${aibuddyScreen} 375w`,
              placeholder: aibuddyScreen,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-3"
        sectionRef={projectThree}
        visible={visibleSections.includes(projectThree.current)}
        index={3}
        title="TeamFlow — AI Team & Project Workspace"
        description="Full-stack multi-tenant workspace with password-protected onboarding, 6-role RBAC permission simulator, ⌘K search, workload/delivery analytics, and an isolated Neon DB Portfolio Demo Sandbox."
        buttonText="Visit TeamFlow"
        buttonLink="https://teamflow-ai-navy.vercel.app/"
        model={{
          type: 'laptop',
          alt: 'TeamFlow Workspace Dashboard',
          textures: [
            {
              srcSet: `${teamflowScreen} 1280w`,
              placeholder: teamflowScreen,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-4"
        alternate
        sectionRef={projectFour}
        visible={visibleSections.includes(projectFour.current)}
        index={4}
        title="NVIDIA Agentic AI Certification"
        description="Certificate of Competency in Building Agentic AI Applications with Large Language Models (Issued Dec 8, 2026 · ID: Dnd4d4A3QbGU0EpxYwlxYg)."
        buttonText="View Certificate"
        buttonLink="https://drive.google.com/file/d/1fOiRObLzmApP9z7P3v1hWCMGtijFee8I/view?usp=sharing"
        model={{
          type: 'phone',
          alt: 'NVIDIA Agentic AI Certificate',
          textures: [
            {
              srcSet: `${nvidiaCertScreen} 375w`,
              placeholder: nvidiaCertScreen,
            },
            {
              srcSet: `${nvidiaCertScreen} 375w`,
              placeholder: nvidiaCertScreen,
            },
          ],
        }}
      />
      <Experience
        sectionRef={experience}
        visible={visibleSections.includes(experience.current)}
        id="experience"
      />
      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="details"
      />
      <Footer />
    </div>
  );
};
