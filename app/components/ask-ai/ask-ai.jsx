import { useEffect, useState } from 'react';
import styles from './ask-ai.module.css';

const KNOWLEDGE = [
  {
    id: 'eci',
    chip: 'How did you scale ECI-GPT?',
    keywords: ['eci', 'rag', 'chroma', 'fts5', 'pdf', 'ocr'],
    answer:
      'Built end to end as sole developer for 20 Election Commission officials: scaled the index to 23,207 document versions (331,899 searchable units), combined Chroma dense search + SQLite FTS5 keyword search + reranking, deduplicated 35,830 files to 26,477, and delivered source-cited answers under 5 seconds with a no-answer fallback.',
    source: 'Source: ECI Knowledge Platform (ECI-GPT) · Case Study /projects/eci-gpt',
  },
  {
    id: 'cuga',
    chip: 'IBM CUGA PR #492',
    keywords: ['cuga', 'ibm', 'pr', '492', 'open source', 'observability'],
    answer:
      'Implemented typed, ordered policy observability across LangGraph subgraphs, tool approval/denial, streaming, output formatting, and multi-agent delegation in IBM CUGA Agent SDK, plus end-to-end CugaAgent.invoke() regression tests (merged PR #492).',
    source: 'Source: github.com/cuga-project/cuga-agent/pull/492',
  },
  {
    id: 'voice',
    chip: 'Voice AI & Krishi Saathi',
    keywords: ['voice', 'krishi', 'asr', 'tts', 'parakeet', 'magpie', 'buddy', 'ev', 'telugu'],
    answer:
      'Integrated Parakeet ASR and Magpie TTS over FastAPI WebSockets for real-time speech-to-speech experiences. Used in Krishi Saathi (English/Telugu agricultural AI with 12 IBM CUGA policies, 5 typed contracts, Langfuse traces, and 10/10 behavioral checks) and AI Buddy (in-car EV assistant with MapmyIndia GeoJSON & ChromaDB).',
    source: 'Source: NxtGen Cloud Technologies · /projects/krishi-saathi',
  },
  {
    id: 'teamflow',
    chip: 'TeamFlow Workspace',
    keywords: ['teamflow', 'workspace', 'neon', 'rbac', 'sandbox'],
    answer:
      'Full-stack team & project workspace deployed at teamflow-ai-navy.vercel.app featuring password-protected onboarding, an isolated in-memory Portfolio Demo Sandbox alongside live Neon DB, 6-role RBAC permission simulator, ⌘K search, and workload/delivery analytics.',
    source: 'Source: /projects/teamflow · https://teamflow-ai-navy.vercel.app/',
  },
  {
    id: 'cert',
    chip: 'NVIDIA Certificate',
    keywords: ['nvidia', 'cert', 'certificate', 'dli', 'contact', 'email', 'hire'],
    answer:
      'Holds NVIDIA Certificate of Competency in Building Agentic AI Applications with Large Language Models (Issued Dec 8, 2026 · ID: Dnd4d4A3QbGU0EpxYwlxYg). Reach Subhasish at subhasish1802@gmail.com or +91 7978212554 (Bengaluru).',
    source: 'Source: learn.nvidia.com/certificates?id=Dnd4d4A3QbGU0EpxYwlxYg',
  },
];

export const AskAi = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [answerText, setAnswerText] = useState(KNOWLEDGE[0].answer);
  const [sourceText, setSourceText] = useState(KNOWLEDGE[0].source);
  const [streamed, setStreamed] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const onKeyDown = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(prev => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!open || !answerText) return;
    setStreamed('');
    let i = 0;
    const timer = setInterval(() => {
      i += 5;
      setStreamed(answerText.slice(0, i));
      if (i >= answerText.length) clearInterval(timer);
    }, 14);
    return () => clearInterval(timer);
  }, [open, answerText]);

  const askGemini = async question => {
    const trimmed = question.trim();
    if (!trimmed) return;

    setLoading(true);
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data?.answer) {
          setAnswerText(data.answer);
          setSourceText('Powered by Gemini 2.5 Flash · Grounded in Subhasish’s Resume');
          setLoading(false);
          return;
        }
      }
    } catch {
      // Fallback to local grounded knowledge below
    }

    const lower = trimmed.toLowerCase();
    const match =
      KNOWLEDGE.find(item => item.keywords.some(kw => lower.includes(kw))) ||
      KNOWLEDGE[0];
    setAnswerText(match.answer);
    setSourceText(match.source);
    setLoading(false);
  };

  const handleSubmit = e => {
    e.preventDefault();
    askGemini(query);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={styles.trigger}
        aria-label="Ask Subhasish AI"
      >
        <span>Ask AI</span>
        <span className={styles.kbd}>⌘K</span>
      </button>

      {open && (
        <div
          className={styles.backdrop}
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Ask Subhasish AI Assistant"
        >
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <form className={styles.header} onSubmit={handleSubmit}>
              <span className={styles.prompt}>&gt;_</span>
              <input
                autoFocus
                className={styles.input}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Ask anything about Subhasish (press Enter)..."
              />
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setOpen(false)}
              >
                ESC
              </button>
            </form>

            <div className={styles.chips}>
              {KNOWLEDGE.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className={styles.chip}
                  onClick={() => {
                    setQuery(item.chip);
                    setAnswerText(item.answer);
                    setSourceText(item.source);
                  }}
                >
                  {item.chip}
                </button>
              ))}
            </div>

            <div className={styles.body}>
              <p className={styles.answer}>
                {loading ? 'Thinking with Gemini...' : streamed}
              </p>
              <p className={styles.citation}>{sourceText}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
