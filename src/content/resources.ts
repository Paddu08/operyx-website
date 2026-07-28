export type Resource = {
  slug: string;
  title: string;
  type: "Guide" | "Whitepaper" | "Brief";
  excerpt: string;
  body: string[];
};

export const resources: Resource[] = [
  {
    slug: "healthcare-ai-readiness-checklist",
    title: "Healthcare AI readiness checklist",
    type: "Guide",
    excerpt:
      "A practical checklist for PHI handling, HITL design, and rollout sequencing.",
    body: [
      "Inventory data sources and access boundaries before model selection.",
      "Define human review policies for documentation, triage, and recommendations.",
      "Establish audit log requirements and retention aligned to your legal counsel.",
      "Pilot with one specialty workflow, then expand with shared platform controls.",
    ],
  },
  {
    slug: "supply-chain-exception-playbooks",
    title: "Supply chain exception playbooks",
    type: "Whitepaper",
    excerpt:
      "Design patterns for ETA risk, inventory allocation, and multi-tier escalation.",
    body: [
      "Classify exceptions by blast radius and time-to-impact.",
      "Score lanes and nodes with multi-signal features, not single KPIs.",
      "Attach playbooks to agents so recommendations are actionable.",
      "Close the loop with outcome telemetry to improve next-cycle decisions.",
    ],
  },
  {
    slug: "platform-security-capabilities",
    title: "Platform security capabilities overview",
    type: "Brief",
    excerpt:
      "Capability language for HIPAA-aligned architecture and GDPR-aware design—without fake seals.",
    body: [
      "Encryption in transit and at rest for sensitive workloads.",
      "RBAC and least-privilege service identities.",
      "Full audit trails for model-assisted actions.",
      "API-first integration with enterprise identity providers.",
    ],
  },
];

export function getResource(slug: string) {
  return resources.find((r) => r.slug === slug);
}
