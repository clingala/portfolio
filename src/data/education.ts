export interface Education {
  school: string;
  degree: string;
  period: string;
  location: string;
  detail: string;
}

export const education: Education[] = [
  {
    school: "Texas A&M University — Corpus Christi",
    degree: "M.S. in Computer Science",
    period: "Aug 2024 — May 2026",
    location: "Corpus Christi, TX",
    detail: "GPA 3.6 / 4.0 · Focus on Machine Learning, Generative AI, NLP, and applied ML systems.",
  },
  {
    school: "Anurag University",
    degree: "B.Tech in Electronics & Communication Engineering",
    period: "Nov 2020 — May 2024",
    location: "Hyderabad, India",
    detail: "GPA 9.2 / 10.0 · Foundation in programming, signal processing, and systems.",
  },
];

export const certifications: string[] = [
  "Machine Learning Crash Course — Google",
  "Google AI Professional Certificate — Google",
  "Machine Learning Specialization — DeepLearning.AI",
  "GenAI Job Simulation — BCG",
  "Data Analytics Job Simulation — Tata Group",
];
