import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { useState } from 'react';
import styles from './experience.module.css';

const WORK_EXPERIENCE = [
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
    role: 'Open-Source Contributor',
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
];

const STACK_ITEMS = [
  { name: 'Generative AI', group: 'AI & Agents', short: 'AI' },
  { name: 'LLMs', group: 'AI & Agents', short: 'AI' },
  { name: 'LangGraph', group: 'AI & Agents', short: 'AG' },
  { name: 'LangChain', group: 'AI & Agents', short: 'AG' },
  { name: 'ReAct', group: 'AI & Agents', short: 'AG' },
  { name: 'IBM CUGA', group: 'AI & Agents', short: 'AG' },
  { name: 'Multi-Agent Orchestration', group: 'AI & Agents', short: 'AG' },
  { name: 'Prompt Engineering', group: 'AI & Agents', short: 'AI' },

  { name: 'ChromaDB', group: 'RAG & Data', short: 'DB' },
  { name: 'Neo4j', group: 'RAG & Data', short: 'DB' },
  { name: 'SQLite FTS5', group: 'RAG & Data', short: 'DB' },
  { name: 'Embeddings', group: 'RAG & Data', short: 'RAG' },
  { name: 'Hybrid Retrieval', group: 'RAG & Data', short: 'RAG' },
  { name: 'Reranking', group: 'RAG & Data', short: 'RAG' },
  { name: 'Document Chunking', group: 'RAG & Data', short: 'RAG' },
  { name: 'MongoDB', group: 'RAG & Data', short: 'DB' },
  { name: 'MySQL', group: 'RAG & Data', short: 'DB' },
  { name: 'SQLAlchemy', group: 'RAG & Data', short: 'ORM' },

  { name: 'Python', group: 'Backend & Voice', short: 'BE' },
  { name: 'FastAPI', group: 'Backend & Voice', short: 'BE' },
  { name: 'REST', group: 'Backend & Voice', short: 'API' },
  { name: 'WebSocket', group: 'Backend & Voice', short: 'IO' },
  { name: 'Uvicorn', group: 'Backend & Voice', short: 'ASGI' },
  { name: 'Parakeet ASR', group: 'Backend & Voice', short: 'VOX' },
  { name: 'Magpie TTS', group: 'Backend & Voice', short: 'VOX' },
  { name: 'GeoJSON', group: 'Backend & Voice', short: 'MAP' },

  { name: 'Pydantic', group: 'Quality & Observability', short: 'QA' },
  { name: 'Langfuse', group: 'Quality & Observability', short: 'OBS' },
  { name: 'OpenTelemetry', group: 'Quality & Observability', short: 'OBS' },
  { name: 'Regression Testing', group: 'Quality & Observability', short: 'QA' },
  { name: 'Git / GitHub', group: 'Quality & Observability', short: 'DEV' },
];

const CATEGORIES = [
  'All',
  'AI & Agents',
  'RAG & Data',
  'Backend & Voice',
  'Quality & Observability',
];

export const Experience = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const titleId = `${id}-title`;

  const visibleStack =
    activeCategory === 'All'
      ? STACK_ITEMS
      : STACK_ITEMS.filter(item => item.group === activeCategory);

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
                  Work &amp; Open Source
                </div>
              </div>
              <Heading
                className={styles.title}
                data-visible={isVisible}
                level={3}
                id={titleId}
              >
                <DecoderText text="Experience" start={isVisible} delay={300} />
              </Heading>
            </div>

            {/* Work Experience & Open Source */}
            <div className={styles.grid}>
              {WORK_EXPERIENCE.map((item, idx) => (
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

            {/* Separate Education & Certification */}
            <div className={styles.eduSection}>
              <div className={styles.subHeading}>Education &amp; Certification</div>
              <div className={styles.eduGrid}>
                <div className={styles.eduCard}>
                  <div className={styles.period}>2020 — 2024 · EDUCATION</div>
                  <div className={styles.eduTitle}>
                    BTech, Computer Science and Engineering
                  </div>
                  <div className={styles.eduMeta}>NIST, Berhampur</div>
                </div>
                <div className={styles.eduCard}>
                  <div className={styles.period}>DEC 2026 · CERTIFICATION</div>
                  <div className={styles.eduTitle}>
                    Building Agentic AI Applications with LLMs
                  </div>
                  <div className={styles.eduMeta}>
                    NVIDIA · ID: Dnd4d4A3QbGU0EpxYwlxYg ·{' '}
                    <Link href="https://drive.google.com/file/d/1fOiRObLzmApP9z7P3v1hWCMGtijFee8I/view?usp=sharing">
                      View PDF
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Tech Stack */}
            <div className={styles.stackSection}>
              <div className={styles.stackHeader}>
                <div className={styles.subHeading} style={{ marginBottom: 0 }}>
                  Technical Stack
                </div>
                <div className={styles.tabs} role="tablist" aria-label="Tech stack filter">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === cat}
                      data-active={activeCategory === cat}
                      onClick={() => setActiveCategory(cat)}
                      className={styles.tab}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.chipGrid}>
                {visibleStack.map(skill => (
                  <div key={skill.name} className={styles.chip}>
                    <span className={styles.chipDot} />
                    <span className={styles.chipName}>{skill.name}</span>
                    <span className={styles.chipCat}>{skill.short}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
