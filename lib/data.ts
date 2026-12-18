// lib/data.ts
// Single source of truth for all portfolio content. Edit here, not in the components.

export const profile = {
  name: "Sourav Ram Mani",
  firstName: "Sourav",
  lastName: "Ram Mani",
  role: "Software Engineer & Systems Architect",
  tagline: "Building tools that read, learn from, and test other people's code.",
  summary:
    "Local-first AI agents for incident investigation and migration safety, codebase dependency graphs, fine-tuned review models and autonomous browser testing.",
  location: "Kolkata, India",
  availability: "Open to internships & SWE roles",
  email: "srm.deku.ug@gmail.com",
  phone: { display: "+91 70013 15516", href: "tel:+917001315516" },
  github: { handle: "@dekuotaku123", url: "https://github.com/dekuotaku123" },
  linkedin: { handle: "/in/souravrammani", url: "https://linkedin.com/in/souravrammani" },
  siteUrl: "https://portfolio-mu-blue-25.vercel.app",
} as const;

export const navItems = [
  { id: "intro", label: "Intro" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "arsenal", label: "Arsenal" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
] as const;

export const focusAreas = [
  "Agentic AI Systems",
  "Local LLMs & Ollama",
  "Observability & SRE",
  "Static Analysis & DAGs",
  "LLM Fine-Tuning",
  "Autonomous QA Agents",
  "Python & TypeScript",
  "PostgreSQL",
];

export type Project = {
  name: string;
  kicker: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repo?: string;
};

const gh = (repo: string) => `${profile.github.url}/${repo}`;

export const projects: Project[] = [
  {
    name: "OpsLens",
    kicker: "Agentic incident investigation",
    summary:
      "A tool-using LangGraph agent, driven by a local Qwen model, that investigates incidents in a realistically instrumented microservice system and writes an evidence-referenced report.",
    highlights: [
      "Real telemetry pipeline: Prometheus metrics, Loki logs and OpenTelemetry traces in Tempo, with context propagated through HTTP and Redis Streams.",
      "Bounded 13-node investigation loop calling seven allowlisted, read-only diagnostic tools with per-tool timeouts and result-size limits.",
      "Deterministic verification grades every hypothesis against independent evidence; the model can never upgrade a verdict or invent evidence IDs.",
      "Prompt-injection resistant by design, with five recoverable fault scenarios and a live React dashboard streamed over SSE.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Ollama",
      "OpenTelemetry",
      "Prometheus",
      "PostgreSQL",
      "Redis",
      "Docker",
      "React",
      "TypeScript",
    ],
    repo: gh("opslens"),
  },
  {
    name: "SchemaSentinel",
    kicker: "Migration risk analysis",
    summary:
      "Reads a proposed PostgreSQL migration, the schema and the application code, then explains what will change, what can break and what it could not establish.",
    highlights: [
      "Parses SQL with SQLGlot and Alembic with Python AST; migrations are never executed by the backend.",
      "16 deterministic risk rules with evidence-backed severities, plus AST mapping of SQLAlchemy models, raw SQL and call graphs.",
      "Optionally verifies the migration in a disposable, least-privilege PostgreSQL sandbox with an allowlist-first statement policy.",
      "Every finding is labelled with how it is known, and expand-and-contract plans are recommended with rollback notes.",
    ],
    stack: ["Python", "PostgreSQL", "SQLGlot", "LangGraph", "Ollama", "Docker", "React", "TypeScript"],
    repo: gh("schemasentinel"),
  },
  {
    name: "CodeImpact-Graph",
    kicker: "Static analysis & dependency graphs",
    summary:
      "A local-first static analysis tool that maps repository dependencies into interactive directed acyclic graphs to make large refactors safer.",
    highlights: [
      "Custom AST parser with stateful traversal that resolves OOP self-method references to their true class origins, eliminating orphaned nodes.",
      "Renders 1,000+ node graphs smoothly using Dagre for headless layout and React Flow, with live node search and source inspection.",
      "Local LLM risk audits and contextual Q&A via Ollama, with context-window throttling to fit 6 GB of VRAM.",
    ],
    stack: ["Python", "FastAPI", "React", "React Flow", "Dagre", "Ollama"],
    repo: gh("CodeImpact-Graph"),
  },
  {
    name: "AI Testing Automation Agent",
    kicker: "Autonomous browser QA",
    summary:
      "An AI QA platform that analyses GitHub codebases and synthesises end-to-end test suites, then runs them in real cloud browsers.",
    highlights: [
      "Generates production-ready E2E test suites from repository analysis.",
      "Executes tests in real headless cloud browsers through the Browserbase SDK.",
      "SaaS backend with Clerk auth, Neon PostgreSQL and Stripe webhooks.",
    ],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Browserbase", "Stripe"],
    repo: gh("AI-Testing-Automation-Agent"),
  },
  {
    name: "Style-Aligned Code Review Assistant",
    kicker: "LLM fine-tuning",
    summary:
      "A small code-review model fine-tuned to enforce a team's style guide, aligned on tone and quantised for fast local inference.",
    highlights: [
      "Fine-tuned Qwen-4B with QLoRA and Unsloth to enforce style guides during review.",
      "Direct Preference Optimization on 1,500 preference triplets to align feedback tone.",
      "Quantised to 4-bit GGUF for low-latency local deployment.",
    ],
    stack: ["Qwen", "QLoRA", "DPO", "Unsloth", "PyTorch"],
  },
];

export const skillGroups = [
  { title: "Languages", items: ["Python", "TypeScript", "JavaScript (ES6+)", "C++", "C", "SQL"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Redux", "Framer Motion"] },
  { title: "Backend", items: ["FastAPI", "Node.js", "Express.js", "REST", "JWT", "SSE"] },
  { title: "AI & ML", items: ["PyTorch", "LangGraph", "LLMs", "RAG", "Ollama", "QLoRA", "Unsloth"] },
  {
    title: "Data & Infra",
    items: ["PostgreSQL", "MongoDB", "Redis", "Docker", "Prometheus", "OpenTelemetry", "Git", "Vercel"],
  },
] as const;

export const education = {
  degree: "B.Tech in Computer Science",
  school: "University of Engineering and Management, Kolkata",
  period: "2023 – 2027",
  coursework: [
    "Data Structures & Algorithms",
    "Software Methodology & Systems Programming",
    "Database Management Systems",
    "Artificial Intelligence & Machine Learning",
  ],
};

export const certifications = [
  { name: "Introduction to Large Language Models", issuer: "NPTEL, IIT Delhi" },
  { name: "Deep Learning", issuer: "NPTEL, IIT Ropar" },
  { name: "Improving Deep Neural Networks", issuer: "DeepLearning.AI" },
  { name: "The Web Developer Bootcamp", issuer: "Colt Steele" },
];
