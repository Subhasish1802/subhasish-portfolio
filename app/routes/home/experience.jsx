import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { useState } from 'react';
import styles from './experience.module.css';

const EXPERIENCE_ITEMS = [
  {
    period: 'APR 2025 — PRESENT',
    role: 'AI Engineer',
    org: 'NxtGen Cloud Technologies · Bengaluru',
    bullets: [
      'Designed LangGraph ReAct agents and FastAPI REST/WebSocket backends for multi-intent, multi-turn conversational systems across automotive, agriculture, legal, and financial domains.',
      'Built hybrid Neo4j + ChromaDB retrieval with query decomposition and reranking across corpora of 100K–500K+ documents.',
      'Integrated Parakeet ASR and Magpie TTS through a WebSocket bridge for real-time speech-to-speech interaction.',
    ],
  },
  {
    period: '2026 · OPEN SOURCE',
    role: 'Contributor',
    org: 'IBM CUGA Agent SDK',
    bullets: [
      'Implemented typed, ordered policy observability across LangGraph subgraphs, tool approval/denial, streaming, output formatting, and multi-agent delegation.',
      'Added end-to-end CugaAgent.invoke() regression tests and delivered the feature through merged PR #492.',
    ],
    link: {
      label: 'View Merged PR #492',
      href: 'https://github.com/cuga-project/cuga-agent/pull/492',
    },
  },
  {
    period: '2020 — 2024',
    role: 'BTech, Computer Science',
    org: 'NIST, Berhampur',
    bullets: [
      'Bachelor of Technology in Computer Science and Engineering.',
      'NVIDIA Certified in Building Agentic AI Applications with Large Language Models (Dec 2026).',
    ],
    link: {
      label: 'View NVIDIA Certificate',
      href: 'https://drive.google.com/file/d/1fOiRObLzmApP9z7P3v1hWCMGtijFee8I/view?usp=sharing',
    },
  },
];

const SKILL_GROUPS = [
  {
    title: 'AI & Agents',
    items: 'Generative AI · LLMs · LangGraph · LangChain · ReAct · IBM CUGA · Multi-Agent Orchestration',
  },
  {
    title: 'RAG & Data',
    items: 'ChromaDB · Neo4j · SQLite FTS5 · Hybrid Retrieval · Reranking · Semantic Chunking · MongoDB · MySQL',
  },
  {
    title: 'Backend & Voice',
    items: 'Python · FastAPI · REST · WebSocket · Uvicorn · Parakeet ASR · Magpie TTS · GeoJSON',
  },
  {
    title: 'Quality & Tracing',
    items: 'Pydantic · Langfuse · OpenTelemetry · Regression Testing · Git / GitHub · Next.js · Remix',
  },
];

export const Experience = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.experience}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {({ visible: isVisible, nodeRef }) => (
          <div className={styles.inner} ref={nodeRef}>
            <div className={styles.header}>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!isVisible}
                  collapseDelay={600}
                />
                <div className={styles.tagText} data-visible={isVisible}>
                  Track Record
                </div>
              </div>
              <Heading
                className={styles.title}
                data-visible={isVisible}
                level={3}
                id={titleId}
              >
                <DecoderText text="Experience & Stack" start={isVisible} delay={300} />
              </Heading>
            </div>

            <div className={styles.grid}>
              {EXPERIENCE_ITEMS.map((item, idx) => (
                <article
                  key={item.role + item.org}
                  className={styles.card}
                  data-visible={isVisible}
                  style={{ transitionDelay: `${idx * 120}ms` }}
                >
                  <div className={styles.period}>{item.period}</div>
                  <Heading level={5} as="h4" className={styles.role}>
                    {item.role}
                  </Heading>
                  <Text size="s" as="p" className={styles.org}>
                    {item.org}
                  </Text>
                  <ul className={styles.bullets}>
                    {item.bullets.map(bullet => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  {item.link && (
                    <div className={styles.linkWrap}>
                      <Link href={item.link.href}>{item.link.label}</Link>
                    </div>
                  )}
                </article>
              ))}
            </div>

            <div className={styles.skillsWrap}>
              {SKILL_GROUPS.map(group => (
                <div key={group.title}>
                  <div className={styles.skillGroupTitle}>{group.title}</div>
                  <p className={styles.skillList}>{group.items}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
