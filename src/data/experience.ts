export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  tech: string[];
}

export const experiences: Experience[] = [
  {
    company: "Augur Talentcare Pvt. Ltd. — Client: ADNOC",
    role: "AI/ML Engineer",
    period: "May 2022 — Jun 2024",
    description:
      "Built Python data-preprocessing pipelines for industrial sensor and equipment datasets (−25% prep time) and processed large-scale operational data with SQL/Python for predictive-maintenance and asset-monitoring models. Prepared labeled datasets for CV and NLP models (+20% anomaly-detection accuracy), refined feature engineering with data-science teams, and supported Docker/Kubernetes CI/CD for model deployment and real-time inference.",
    tech: ["Python", "Pandas / NumPy", "SQL", "Docker", "Kubernetes", "CI/CD"],
  },
];
