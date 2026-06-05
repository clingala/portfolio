export interface Project {
  title: string;
  description: string;
  tech: string[];
  gradient: string;
  icon: string;
}

export const projects: Project[] = [
  {
    title: "CareerAssist — AI Career & Resume Platform",
    description:
      "Full-stack platform that ingests live job listings and matches them to user profiles. Hybrid job-matching engine pairs a deterministic weighted-precision scoring algorithm with local-LLM re-ranking (Ollama), plus JWT-auth multi-resume management and automated PDF/DOCX resume parsing.",
    tech: ["React", "Node.js / Express", "MongoDB", "Ollama (LLaMA3/Qwen2.5)", "JWT"],
    gradient: "from-violet-500/20 to-fuchsia-600/20",
    icon: "FileText",
  },
  {
    title: "InterviewMind — AI Career Memory & Interview Prep",
    description:
      "Captures daily voice notes, transcribes them via Whisper, and extracts structured STAR-format career moments with GPT into PostgreSQL + pgvector. A hybrid story-matching engine aligns job-description competencies to a user's moments via semantic search, skill-tag filtering, recency boosting, and confidence scoring.",
    tech: ["FastAPI", "Next.js", "PostgreSQL", "Whisper API", "GPT"],
    gradient: "from-purple-500/20 to-indigo-600/20",
    icon: "Mic",
  },
  {
    title: "RAG-Powered Knowledge Retrieval System",
    description:
      "Retrieval-augmented generation system that ingests structured documents, generates embeddings, and stores them in PostgreSQL/pgvector. Hybrid retrieval combines vector similarity with keyword/metadata filtering for accurate, low-hallucination GPT responses, with a feedback loop to refine relevance over time.",
    tech: ["Python", "FastAPI", "pgvector", "OpenAI GPT", "LangChain"],
    gradient: "from-fuchsia-500/20 to-pink-600/20",
    icon: "Database",
  },
  {
    title: "Microservices Healthcare Monitoring System",
    description:
      "Healthcare monitoring platform built on FastAPI and Docker-based microservices for vitals tracking, alerts, and reporting across distributed workflows. Real-time data processing over MongoDB and REST APIs with alerting on abnormal vitals, cutting response time for critical conditions by 30%.",
    tech: ["FastAPI", "Docker", "MongoDB", "REST APIs"],
    gradient: "from-indigo-500/20 to-violet-600/20",
    icon: "Activity",
  },
];
