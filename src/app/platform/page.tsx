import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { TechnologyPartners } from "@/components/home/TechnologyPartners";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "Operyx Platform — foundation models, agents, RAG, security, observability, multi-cloud.",
};

const layers = [
  {
    title: "Experience layer",
    items: ["Operator consoles", "Clinician / planner workspaces", "Executive views"],
  },
  {
    title: "Agent runtime",
    items: ["Tool use", "Memory & policies", "HITL escalation"],
  },
  {
    title: "Intelligence layer",
    items: ["Foundation models", "RAG / knowledge", "Evaluation harness"],
  },
  {
    title: "Data & security plane",
    items: ["Connectors", "Encryption & RBAC", "Audit logs", "Multi-cloud deploy"],
  },
];

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title="Architecture for production AI"
        description="A composable foundation spanning models, agents, retrieval, security, and observability—ready for healthcare and supply chain workloads."
        cta={{ href: "/request-demo", label: "Book a platform walkthrough" }}
      />
      <Section>
        <h2 className="text-2xl font-semibold">Reference architecture</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {layers.map((layer, idx) => (
            <GlassCard key={layer.title} className="relative">
              <span className="text-xs font-medium text-cyan">0{idx + 1}</span>
              <h3 className="mt-2 font-semibold">{layer.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {layer.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm text-muted-foreground">
          Data plane integrations include technology partners{" "}
          {siteConfig.partners.map((p) => p.name).join(" and ")} for lakehouse
          and analytics workloads—partner brands, not customer logos.
        </p>
      </Section>
      <TechnologyPartners />
    </>
  );
}
