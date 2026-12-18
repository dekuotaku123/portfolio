// lib/techMeta.ts
// Brand icon and accent colour for each technology shown in the Arsenal section.
import type { IconType } from "react-icons";
import {
  SiC,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFramer,
  SiGit,
  SiJavascript,
  SiJsonwebtokens,
  SiLanggraph,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiOpentelemetry,
  SiPostgresql,
  SiPrometheus,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { Activity, Boxes, Brain, Database, Network, Radio, Sparkles } from "lucide-react";

export type TechMeta = { icon: IconType | typeof Brain; color: string };

// Colours are brand colours, lightened where the original is too dark for a black background.
export const techMeta: Record<string, TechMeta> = {
  Python: { icon: SiPython, color: "#4b8bbe" },
  TypeScript: { icon: SiTypescript, color: "#3178c6" },
  "JavaScript (ES6+)": { icon: SiJavascript, color: "#f7df1e" },
  "C++": { icon: SiCplusplus, color: "#659ad2" },
  C: { icon: SiC, color: "#a8b9cc" },
  SQL: { icon: Database, color: "#2dd4bf" },
  React: { icon: SiReact, color: "#61dafb" },
  "Next.js": { icon: SiNextdotjs, color: "#ffffff" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#38bdf8" },
  Redux: { icon: SiRedux, color: "#a58bdc" },
  "Framer Motion": { icon: SiFramer, color: "#e64fd8" },
  FastAPI: { icon: SiFastapi, color: "#05998b" },
  "Node.js": { icon: SiNodedotjs, color: "#5fa04e" },
  "Express.js": { icon: SiExpress, color: "#ffffff" },
  REST: { icon: Network, color: "#f59e0b" },
  JWT: { icon: SiJsonwebtokens, color: "#d63aff" },
  SSE: { icon: Radio, color: "#f59e0b" },
  PyTorch: { icon: SiPytorch, color: "#ee4c2c" },
  LangGraph: { icon: SiLanggraph, color: "#7fc8ff" },
  LLMs: { icon: Brain, color: "#f59e0b" },
  RAG: { icon: Boxes, color: "#2dd4bf" },
  Ollama: { icon: SiOllama, color: "#ffffff" },
  QLoRA: { icon: Sparkles, color: "#f59e0b" },
  Unsloth: { icon: Sparkles, color: "#34d399" },
  PostgreSQL: { icon: SiPostgresql, color: "#6b9bd1" },
  MongoDB: { icon: SiMongodb, color: "#47a248" },
  Redis: { icon: SiRedis, color: "#ff4438" },
  Docker: { icon: SiDocker, color: "#2496ed" },
  Prometheus: { icon: SiPrometheus, color: "#e6522c" },
  OpenTelemetry: { icon: SiOpentelemetry, color: "#f5a800" },
  Git: { icon: SiGit, color: "#f05032" },
  Vercel: { icon: SiVercel, color: "#ffffff" },
};

export const fallbackTech: TechMeta = { icon: Activity, color: "#a1a1aa" };

/** Skill names that should also count a project's stack entries with a different name. */
export const techAliases: Record<string, string[]> = {
  SQL: ["PostgreSQL", "SQLGlot"],
  LLMs: ["Ollama", "Qwen", "LangGraph"],
  "JavaScript (ES6+)": ["Next.js"],
};
