export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Generative AI & LLMs",
    icon: "Brain",
    skills: [
      { name: "LLMs & RAG", level: 92 },
      { name: "LangChain / LangGraph", level: 88 },
      { name: "Hugging Face Transformers", level: 85 },
      { name: "Prompt Engineering", level: 90 },
      { name: "Vector Search (FAISS / Chroma)", level: 84 },
    ],
  },
  {
    category: "ML & Programming",
    icon: "Code",
    skills: [
      { name: "Python", level: 93 },
      { name: "PyTorch", level: 85 },
      { name: "TensorFlow / Scikit-learn", level: 82 },
      { name: "NLP & Feature Engineering", level: 86 },
      { name: "SQL", level: 84 },
    ],
  },
  {
    category: "Backend & MLOps",
    icon: "Server",
    skills: [
      { name: "FastAPI / Flask", level: 90 },
      { name: "Docker", level: 86 },
      { name: "Kubernetes", level: 78 },
      { name: "AWS (EC2 / S3)", level: 80 },
      { name: "CI/CD (GitHub Actions)", level: 82 },
    ],
  },
];
