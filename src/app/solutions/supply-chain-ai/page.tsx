import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Reveal } from "@/components/primitives/Reveal";
import Link from "next/link";
import { caseStudies } from "@/content/case-studies";

export const metadata = pageMetadata({
  title: "Supply Chain Intelligence",
  description:
    "Demand sensing, inventory intelligence, and exception playbooks for multi-tier networks.",
  path: "/solutions/supply-chain-ai",
});

const modules = [
  "Demand sensing",
  "Inventory optimization",
  "ETA & risk scoring",
  "Exception playbooks",
  "Supplier risk signals",
  "Control tower experiences",
];

const benefits = [
  "Fewer expedites through earlier exception detection",
  "Planner copilots with explainable recommendations",
  "Network visibility across tiers and partners",
  "Lakehouse-ready integrations (Snowflake, Databricks)",
];

export default function SupplyChainAIPage() {
  const related = caseStudies.filter((c) =>
    ["Supply Chain", "Manufacturing", "Retail"].includes(c.industry),
  );

  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Supply Chain Intelligence"
        description="Decisioning for logistics, manufacturing, and distribution networks—beyond dashboards into ranked exceptions and playbooks."
        cta={{ href: "/contact", label: "Discuss Your AI Project" }}
      />
      <Section>
        <h2 className="text-2xl font-semibold">Modules</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m, i) => (
            <Reveal key={m} delay={i * 0.03}>
              <GlassCard className="py-4">
                <p className="font-medium">{m}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section className="section-alt">
        <h2 className="text-2xl font-semibold">Benefits</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {benefits.map((b) => (
            <li key={b} className="glass rounded-xl px-4 py-3 text-sm">
              {b}
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <h2 className="text-2xl font-semibold">Related solution demonstrations</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {related.map((c) => (
            <Link key={c.slug} href={`/case-studies/${c.slug}`}>
              <GlassCard>
                <p className="text-xs uppercase tracking-[0.14em] text-primary">{c.industry}</p>
                <h3 className="mt-2 font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.summary}</p>
              </GlassCard>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
