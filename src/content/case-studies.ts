export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  challenge: string;
  solution: string;
  approach: string[];
  outcomes: { label: string; value: string }[];
  stack: string[];
  architecture: string;
  roiNote: "Illustrative / demo values";
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "global-healthcare-network",
    title: "Clinical Documentation & Care Operations",
    industry: "Healthcare",
    summary:
      "Unified clinical documentation and care-ops intelligence across multi-region facilities.",
    challenge:
      "Fragmented EHR workflows and inconsistent documentation quality slowed care coordination across regional hospitals.",
    solution:
      "Operyx Healthcare AI for clinical documentation assistance, pathway recommendations, and operational dashboards with human-in-the-loop review.",
    approach: [
      "Secure RAG over approved clinical knowledge bases",
      "Role-based access aligned to care teams",
      "Audit logging for every model-assisted action",
      "Phased rollout across specialty departments",
    ],
    outcomes: [
      { label: "Documentation turnaround", value: "↓ 38%" },
      { label: "Care coordination cycle time", value: "↓ 22%" },
      { label: "Clinician satisfaction", value: "↑ 27%" },
    ],
    stack: ["Operyx Agents", "RAG", "EHR connectors", "Observability"],
    architecture:
      "Edge-safe inference gateway → retrieval layer → specialty agents → clinician review UI → audit store.",
    roiNote: "Illustrative / demo values",
  },
  {
    slug: "multi-specialty-hospital-group",
    title: "Discharge Summary Drafting",
    industry: "Healthcare",
    summary:
      "AI-assisted discharge summaries and quality reviews for a multi-specialty hospital group.",
    challenge:
      "Manual discharge documentation created backlogs and delayed bed turnover.",
    solution:
      "Clinical documentation copilots with specialty templates and quality guardrails.",
    approach: [
      "Template-aware generation",
      "PHI-minimizing redaction pipelines",
      "Supervisor review queues",
      "KPI dashboards for HIM teams",
    ],
    outcomes: [
      { label: "Discharge summary latency", value: "↓ 41%" },
      { label: "Bed turnaround", value: "↑ 18%" },
      { label: "Rework rate", value: "↓ 29%" },
    ],
    stack: ["Foundation models", "HITL workflows", "RBAC", "Analytics"],
    architecture:
      "Ingest → normalize → specialty agent → human review → EHR write-back.",
    roiNote: "Illustrative / demo values",
  },
  {
    slug: "regional-logistics-provider",
    title: "Logistics Exception Management",
    industry: "Supply Chain",
    summary:
      "Demand sensing and exception management for a regional logistics network.",
    challenge:
      "Late exception detection caused costly expedites and SLA misses.",
    solution:
      "Supply Chain AI for demand sensing, ETA risk scoring, and proactive exception playbooks.",
    approach: [
      "Multi-signal demand fusion",
      "Risk scoring across lanes",
      "Agent-assisted exception triage",
      "Control-tower visualizations",
    ],
    outcomes: [
      { label: "Expedite spend", value: "↓ 24%" },
      { label: "On-time delivery", value: "↑ 11%" },
      { label: "Exception MTTR", value: "↓ 33%" },
    ],
    stack: ["Agents", "Streaming features", "Control tower", "Snowflake"],
    architecture:
      "Event streams → feature store → prediction agents → playbook orchestration → ops UI.",
    roiNote: "Illustrative / demo values",
  },
  {
    slug: "manufacturing-enterprise",
    title: "Inventory & Supplier Risk Planning",
    industry: "Manufacturing",
    summary:
      "Inventory intelligence and supplier risk monitoring for discrete manufacturing.",
    challenge:
      "Safety-stock policies were static and supplier risk was reactive.",
    solution:
      "Inventory optimization with supplier risk signals and planner copilots.",
    approach: [
      "SKU-level demand models",
      "Supplier risk scoring",
      "Planner recommendation agents",
      "What-if scenario tools",
    ],
    outcomes: [
      { label: "Inventory carrying cost", value: "↓ 16%" },
      { label: "Stockout incidents", value: "↓ 28%" },
      { label: "Planner productivity", value: "↑ 31%" },
    ],
    stack: ["RAG", "Optimization", "Databricks", "Observability"],
    architecture:
      "ERP/WMS sync → lakehouse features → optimization + agents → planner workspace.",
    roiNote: "Illustrative / demo values",
  },
  {
    slug: "retail-distribution-company",
    title: "Retail Fulfilment Allocation",
    industry: "Retail",
    summary:
      "Omnichannel fulfillment intelligence for a retail distribution network.",
    challenge:
      "Fulfillment decisions lacked real-time inventory truth across channels.",
    solution:
      "Unified inventory visibility with allocation recommendations and SLA monitoring.",
    approach: [
      "Near-real-time inventory sync",
      "Allocation agents",
      "SLA risk alerts",
      "Network heatmaps",
    ],
    outcomes: [
      { label: "Fill rate", value: "↑ 9%" },
      { label: "Split-shipment rate", value: "↓ 21%" },
      { label: "Markdown leakage", value: "↓ 14%" },
    ],
    stack: ["Agents", "Inventory graph", "Analytics", "API-first platform"],
    architecture:
      "Channel feeds → inventory graph → allocation agents → fulfillment APIs.",
    roiNote: "Illustrative / demo values",
  },
  {
    slug: "pharmaceutical-organization",
    title: "Cold-Chain Monitoring",
    industry: "Life Sciences",
    summary:
      "Cold-chain and compliance-aware logistics intelligence for pharma distribution.",
    challenge:
      "Temperature excursions and documentation gaps created compliance risk.",
    solution:
      "Monitoring agents with excursion detection, documentation assistance, and audit trails.",
    approach: [
      "IoT signal ingestion",
      "Excursion detection models",
      "Document generation with review",
      "Immutable audit logs",
    ],
    outcomes: [
      { label: "Excursion response time", value: "↓ 45%" },
      { label: "Documentation completeness", value: "↑ 36%" },
      { label: "Investigation effort", value: "↓ 30%" },
    ],
    stack: ["Streaming", "Agents", "Encryption", "Audit logs"],
    architecture:
      "Sensor/event bus → detection agents → investigator workspace → compliance archive.",
    roiNote: "Illustrative / demo values",
  },
  {
    slug: "enterprise-supply-chain-network",
    title: "Multi-Tier Supply Visibility",
    industry: "Supply Chain",
    summary:
      "End-to-end visibility and AI planning across a multi-tier enterprise supply network.",
    challenge:
      "Multi-tier suppliers and logistics partners operated without a shared decision layer.",
    solution:
      "Platform foundation with multi-cloud data plane, agents, and shared control tower.",
    approach: [
      "Multi-cloud data integration",
      "Shared ontology / knowledge layer",
      "Planning + exception agents",
      "Executive and ops views",
    ],
    outcomes: [
      { label: "Planning cycle time", value: "↓ 35%" },
      { label: "Network visibility", value: "↑ 50%" },
      { label: "Working capital tied in buffer", value: "↓ 12%" },
    ],
    stack: ["Foundation models", "RAG", "Snowflake", "Databricks", "Multi-cloud"],
    architecture:
      "Partner connectors → governed lakehouse → agent runtime → control tower experiences.",
    roiNote: "Illustrative / demo values",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
