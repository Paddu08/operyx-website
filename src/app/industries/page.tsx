import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Reveal } from "@/components/primitives/Reveal";

export const metadata: Metadata = {
  title: "Industries",
  description: "Operyx AI for healthcare, life sciences, logistics, manufacturing, and retail distribution.",
};

const industries = [
  {
    title: "Healthcare providers",
    desc: "Documentation, care ops, and quality workflows with HITL controls.",
  },
  {
    title: "Life sciences & pharma",
    desc: "Compliance-aware logistics intelligence and investigation support.",
  },
  {
    title: "Logistics & 3PL",
    desc: "ETA risk, exception playbooks, and network control towers.",
  },
  {
    title: "Manufacturing",
    desc: "Inventory optimization and supplier risk scoring for planners.",
  },
  {
    title: "Retail distribution",
    desc: "Omnichannel allocation and SLA monitoring across fulfillment nodes.",
  },
  {
    title: "Enterprise supply networks",
    desc: "Multi-tier visibility with shared decisioning layers.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Industry illustration cards"
        description="We focus where regulated workflows and complex networks demand production-grade AI."
      />
      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={i * 0.04}>
              <GlassCard className="min-h-[160px]">
                <div className="mb-4 h-24 rounded-xl bg-gradient-to-br from-royal/30 via-cyan/20 to-emerald/30" />
                <h2 className="text-lg font-semibold">{ind.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{ind.desc}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
