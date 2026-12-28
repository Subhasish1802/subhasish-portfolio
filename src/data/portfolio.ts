export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: "work" | "opensource" | "education";
  summary: string;
  highlights: string[];
  link?: {
    label: string;
    href: string;
  };
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  accent: "cyan" | "violet" | "emerald";
  description: string;
  metrics: { label: string; value: string }[];
  architectureFlow: string[];
  highlights: string[];
  techStack: string[];
  liveUrl?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: string[];
}

export const PROFILE = {
  name: "Subhasish Padhi",
  initials: "SP",
  title: "AI Engineer",
  tagline: "Generative AI · LLMs · Agentic AI · RAG · Voice AI",
  location: "Bengaluru, Karnataka",
  phone: "+91 7978212554",
  email: "subhasish1802@gmail.com",
  linkedin: "https://www.linkedin.com/in/subhasish-padhi-791190314",
  prLink: "https://github.com/cuga-project/cuga-agent/pull/492",
  summary:
    "AI Engineer who takes Generative AI solutions from idea to production. Experienced in retrieval-augmented generation, agentic workflows, and multilingual voice AI, with a track record of owning projects end to end and contributing to open-source AI tooling.",
  cyclingRoles: [
    "Production RAG Platforms",
    "Governed Multi-Agent Systems",
    "Real-Time Voice AI Bridges",
    "Open-Source AI Tooling",
  ],
  heroStats: [
    { value: "331,899+", label: "Searchable RAG Units" },
    { value: "< 5s", label: "Cited Query Latency" },
    { value: "100K–500K+", label: "Hybrid Graph Corpora" },
    { value: "PR #492", label: "IBM CUGA Merged" },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "nxtgen",
    role: "AI Engineer",
    organization: "NxtGen Cloud Technologies",
    period: "Apr 2025 – Present",
    location: "Bengaluru",
    type: "work",
    summary:
      "Architecting and shipping multi-intent, multi-turn conversational AI, hybrid graph-vector retrieval, and real-time voice systems across enterprise verticals.",
    highlights: [
      "Designed LangGraph ReAct agents and FastAPI REST/WebSocket backends for multi-intent, multi-turn conversational systems across automotive, agriculture, legal, and financial use cases.",
      "Built hybrid Neo4j + ChromaDB retrieval with query decomposition and reranking across corpora of 100K–500K+ documents.",
      "Integrated Parakeet ASR and Magpie TTS through a WebSocket bridge to deliver real-time speech-to-speech experiences.",
    ],
    tags: ["LangGraph", "FastAPI", "WebSocket", "Neo4j", "ChromaDB", "Parakeet ASR", "Magpie TTS"],
  },
  {
    id: "ibm-cuga",
    role: "Open-Source Contributor",
    organization: "IBM CUGA Agent SDK",
    period: "2026",
    location: "Open Source",
    type: "opensource",
    summary:
      "Contributed core policy observability and end-to-end regression testing to IBM's CUGA Agent SDK.",
    highlights: [
      "Implemented typed, ordered policy observability across LangGraph subgraphs, tool approval/denial, streaming, output formatting, and multi-agent delegation.",
      "Added end-to-end CugaAgent.invoke() regression tests and delivered the feature through merged PR #492.",
    ],
    link: {
      label: "View Merged PR #492",
      href: "https://github.com/cuga-project/cuga-agent/pull/492",
    },
    tags: ["IBM CUGA", "LangGraph Subgraphs", "Policy Observability", "Regression Testing"],
  },
  {
    id: "nist",
    role: "BTech, Computer Science and Engineering",
    organization: "NIST, Berhampur",
    period: "2020 – 2024",
    location: "Berhampur, India",
    type: "education",
    summary:
      "Undergraduate engineering foundation in computer science, algorithms, databases, and distributed systems.",
    highlights: [
      "Completed Bachelor of Technology in Computer Science and Engineering.",
    ],
    tags: ["Computer Science", "Algorithms", "Systems Engineering"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "eci-gpt",
    title: "ECI Knowledge Platform (ECI-GPT)",
    subtitle: "Enterprise Hybrid RAG System",
    category: "Enterprise RAG",
    accent: "cyan",
    description:
      "Designed, built, and iterated end to end as sole developer—a production hybrid RAG platform serving 20 Election Commission officials with source-cited answers under 5 seconds and a strict no-answer fallback.",
    metrics: [
      { value: "331,899", label: "Searchable Units" },
      { value: "23,207", label: "Doc Versions" },
      { value: "< 5s", label: "Response Time" },
      { value: "26,477", label: "Deduplicated Files" },
    ],
    architectureFlow: [
      "35,830-File Corpus & OCR/Vision Ingestion",
      "Semantic Chunking (Page & Table Preserved)",
      "Chroma Dense + SQLite FTS5 Keyword Search",
      "Reranking, Evidence Selection & No-Answer Gate",
    ],
    highlights: [
      "Scaled the core index to 23,207 document versions (331,899 searchable units) across versioned releases, combining Chroma dense search, SQLite FTS5 keyword search, reranking, and evidence selection.",
      "Engineered ingestion with text extraction for digital pages and OCR/vision for scanned content, plus semantic chunking of 3–100+ page PDFs preserving page references and table relationships.",
      "Deduplicated a 35,830-file corpus to 26,477 unique files, classified relevance, and added a website/official-links layer (2,163 records, 28,745 searchable sections).",
      "Shipped a Helpful/Not-helpful feedback loop and an admin dashboard (filters, review notes, CSV export); isolated releases kept the live v2 system undisturbed.",
    ],
    techStack: ["Python", "FastAPI", "ChromaDB", "SQLite FTS5", "OCR / Vision", "Reranking", "Admin Dashboard"],
  },
  {
    id: "krishi-saathi",
    title: "Krishi Saathi",
    subtitle: "Governed Multilingual Agricultural AI Assistant",
    category: "Governed Agentic AI",
    accent: "violet",
    description:
      "English and Telugu text-and-voice decision-support backend spanning four specialist agricultural domains with deterministic fast paths and policy-governed multi-agent planning.",
    metrics: [
      { value: "12", label: "CUGA Policies" },
      { value: "5", label: "Typed Contracts" },
      { value: "4", label: "Specialist Domains" },
      { value: "10/10", label: "Behavioral Checks" },
    ],
    architectureFlow: [
      "English / Telugu Text & Voice Input",
      "Hybrid Router (Fast Deterministic vs. CUGA)",
      "12 Policies + 5 Typed Tool Contracts",
      "Langfuse Traces & ReAct Fallback",
    ],
    highlights: [
      "Built an English/Telugu, text-and-voice decision-support backend spanning four specialist domains: live market prices, forecasts, soil services, and grounded agricultural knowledge.",
      "Integrated IBM CUGA as a hybrid orchestration layer: deterministic routing keeps focused questions fast, while policy-guided planning handles dependencies and 2+ specialist synthesis using 12 policies and 5 typed tool contracts.",
      "Added Telugu-grounded RAG, prompt/tool/final-answer Langfuse traces, startup warming, /cuga/health, feature-flag rollback, ReAct fallback, and 10 passing offline behavioral checks.",
    ],
    techStack: ["IBM CUGA", "LangGraph", "Langfuse", "Multilingual RAG", "FastAPI", "Pydantic", "Voice AI"],
  },
  {
    id: "ai-buddy",
    title: "AI Buddy",
    subtitle: "In-Car Conversational Assistant for EV",
    category: "Voice & Mobility AI",
    accent: "emerald",
    description:
      "Hands-free, voice-first in-cabin EV assistant unifying navigation, multi-stop route planning, charging discovery, persona shortcuts, and vehicle-manual Q&A in one conversational flow.",
    metrics: [
      { value: "Voice-First", label: "Speech-to-Speech" },
      { value: "GeoJSON", label: "Live Route/Traffic" },
      { value: "Multi-Stop", label: "EV Trip Planner" },
      { value: "1-Flow", label: "Unified ReAct" },
    ],
    architectureFlow: [
      "Parakeet ASR (Real-Time Voice)",
      "LangGraph ReAct Agent",
      "MapmyIndia GeoJSON + ChromaDB Manual RAG",
      "Magpie TTS (Low-Latency Cabin Audio)",
    ],
    highlights: [
      "Built a LangGraph ReAct agent for routing, multi-stop planning, EV charging discovery, persona shortcuts, and vehicle-manual Q&A in one conversational flow.",
      "Combined MapmyIndia route/traffic GeoJSON, ChromaDB retrieval, Parakeet ASR, and Magpie TTS for hands-free, voice-first interaction.",
    ],
    techStack: ["LangGraph", "ReAct", "Parakeet ASR", "Magpie TTS", "MapmyIndia GeoJSON", "ChromaDB", "WebSocket"],
  },
  {
    id: "teamflow-ai",
    title: "TeamFlow",
    subtitle: "AI-Assisted Team & Project Workspace",
    category: "Full-Stack AI App",
    accent: "cyan",
    liveUrl: "https://teamflow-ai-navy.vercel.app/",
    description:
      "Full-stack team and project management workspace with password-protected multi-tenant onboarding, role-based permissions, workload/delivery analytics, an integrated Assistant, and an isolated in-memory Portfolio Demo Sandbox.",
    metrics: [
      { value: "6 Roles", label: "RBAC Permission Views" },
      { value: "Neon DB", label: "Isolated Demo Sandbox" },
      { value: "⌘K", label: "Global Command Search" },
      { value: "Live", label: "Deployed on Vercel" },
    ],
    architectureFlow: [
      "Password-Protected Workspace Onboarding",
      "Isolated In-Memory Sandbox vs. Live Neon DB",
      "RBAC Role-Scope Simulator (6 Permission Levels)",
      "Delivery, Capacity & Audit Log Analytics",
    ],
    highlights: [
      "Built a full workspace overview with Teams, Projects, Active Tasks, Calendar & Leave, People & Roles, Automations, Reports, and Audit Log.",
      "Implemented an isolated in-memory Portfolio Demo Sandbox alongside live Neon database persistence so visitors can explore safely without mutating production data.",
      "Added a live Preview Role Scope switcher (Owner, Admin, Manager, Team Lead, Member, Viewer), ⌘K global search, workload vs. capacity tracking, and an integrated Assistant.",
    ],
    techStack: ["Next.js", "TypeScript", "Neon DB", "RBAC", "Workspace Analytics", "Vercel"],
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  type: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  driveUrl: string;
  verifyUrl: string;
  tags: string[];
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nvidia-agentic-ai",
    title: "Building Agentic AI Applications with Large Language Models",
    type: "Certificate of Competency",
    issuer: "NVIDIA",
    issueDate: "Dec 8, 2026",
    credentialId: "Dnd4d4A3QbGU0EpxYwlxYg",
    driveUrl:
      "https://drive.google.com/file/d/1fOiRObLzmApP9z7P3v1hWCMGtijFee8I/view?usp=sharing",
    verifyUrl:
      "https://learn.nvidia.com/certificates?id=Dnd4d4A3QbGU0EpxYwlxYg",
    tags: ["NVIDIA DLI", "Agentic AI", "LLMs", "Tool Use"],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-agents",
    label: "AI & Agents",
    description: "Multi-agent orchestration, policy governance, and production LLM workflows.",
    skills: [
      "Generative AI",
      "LLMs",
      "LangGraph",
      "LangChain",
      "ReAct",
      "IBM CUGA",
      "Multi-Agent Orchestration",
      "Prompt Engineering",
    ],
  },
  {
    id: "rag-data",
    label: "RAG & Data",
    description: "Hybrid vector, graph, and keyword retrieval across large-scale corpora.",
    skills: [
      "ChromaDB",
      "Neo4j",
      "SQLite FTS5",
      "Embeddings",
      "Hybrid Retrieval",
      "Reranking",
      "Document Chunking",
      "MongoDB",
      "MySQL",
      "SQLAlchemy",
    ],
  },
  {
    id: "backend-voice",
    label: "Backend & Voice",
    description: "Low-latency APIs, WebSocket streaming, and speech-to-speech pipelines.",
    skills: [
      "Python",
      "FastAPI",
      "REST",
      "WebSocket",
      "Uvicorn",
      "Parakeet ASR",
      "Magpie TTS",
      "GeoJSON",
    ],
  },
  {
    id: "quality-obs",
    label: "Quality & Observability",
    description: "Typed contracts, distributed tracing, and automated regression suites.",
    skills: [
      "Pydantic",
      "Langfuse",
      "OpenTelemetry",
      "Regression Testing",
      "Git / GitHub",
    ],
  },
];
