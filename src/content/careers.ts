export type Role = {
  id: string;
  title: string;
  location: string;
  type: "Full-time" | "Contract";
  summary: string;
};

export const careers: Role[] = [
  {
    id: "senior-ai-engineer",
    title: "Senior AI Engineer",
    location: "Chennai / Hybrid",
    type: "Full-time",
    summary:
      "Build production agents, retrieval pipelines, and evaluation harnesses for healthcare and supply chain workloads.",
  },
  {
    id: "platform-engineer",
    title: "Platform Engineer",
    location: "Chennai / Hybrid",
    type: "Full-time",
    summary:
      "Own multi-cloud runtime, observability, and secure deployment paths for Operyx services.",
  },
  {
    id: "solutions-architect",
    title: "Solutions Architect",
    location: "Remote-friendly (India)",
    type: "Full-time",
    summary:
      "Translate enterprise requirements into reference architectures and phased delivery plans.",
  },
];
