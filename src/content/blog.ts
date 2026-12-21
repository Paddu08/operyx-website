export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "enterprise-ai-that-survives-production",
    title: "Enterprise AI that survives production",
    excerpt:
      "Why observability, HITL, and governance matter more than demo accuracy for healthcare and supply chain AI.",
    date: "2026-05-12",
    readingTime: "1 min",
    tags: ["Platform", "Governance"],
    body: [
      "Most AI pilots stall when they meet production constraints: access control, auditability, latency budgets, and change management.",
      "Operyx designs agents and retrieval systems with human-in-the-loop checkpoints, encrypted data paths, and measurable SLOs from day one.",
      "If your roadmap starts with a flashy demo and ends with compliance questions, invert the sequence—and ship systems that operators trust.",
    ],
  },
  {
    slug: "clinical-documentation-without-shortcut-risk",
    title: "Clinical documentation without shortcut risk",
    excerpt:
      "How specialty templates, review queues, and audit trails keep documentation copilots safe and useful.",
    date: "2026-04-02",
    readingTime: "1 min",
    tags: ["Healthcare"],
    body: [
      "Documentation assistance should reduce friction—not invent clinical facts.",
      "Specialty-aware templates, retrieval from approved sources, and mandatory review for high-risk sections are non-negotiable.",
      "The goal is faster throughput with clearer accountability, not unsupervised automation.",
    ],
  },
  {
    slug: "control-towers-need-decisioning",
    title: "Control towers need decisioning, not more dashboards",
    excerpt:
      "Visibility is necessary but insufficient. Supply networks need ranked exceptions and playbook-ready agents.",
    date: "2026-03-18",
    readingTime: "1 min",
    tags: ["Supply Chain"],
    body: [
      "Modern logistics teams already drown in alerts. Adding another dashboard rarely changes outcomes.",
      "Decisioning layers that score risk, propose actions, and route ownership create the step-change operators feel.",
      "Pair that with lakehouse foundations (Snowflake / Databricks partners) and you get durable, explainable recommendations.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
