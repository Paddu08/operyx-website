import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Reveal } from "@/components/primitives/Reveal";
import Link from "next/link";
import { caseStudies } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Healthcare AI",
  description:
    "Clinical documentation, care operations, and quality workflows with HIPAA-aligned architecture.",
};

const modules = [
  "Clinical documentation copilots",
  "Care pathway assistance",
  "Quality & coding review support",
  "Operations dashboards",
  "Specialty knowledge RAG",
  "HITL review queues",
];

const benefits = [
  "Faster documentation turnaround with accountability",
  "Specialty-aware templates instead of generic chat",
  "Audit trails for every model-assisted action",
  "Phased rollout across departments",
];

export default function HealthcareAIPage() {
  const related = caseStudies.filter((c) => c.industry === "Healthcare" || c.industry === "Life Sciences");

  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Healthcare AI"
        description="Production assistants for clinical documentation and care operations—designed with HIPAA-aligned architecture and human-in-the-loop controls."
        cta={{ href: "/request-demo", label: "Request a healthcare demo" }}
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
      <Section className="bg-[var(--navy)]/5 dark:bg-white/[0.02]">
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
        <h2 className="text-2xl font-semibold">Related anonymous case studies</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {related.map((c) => (
            <Link key={c.slug} href={`/case-studies/${c.slug}`}>
              <GlassCard>
                <p className="text-xs uppercase tracking-[0.14em] text-cyan">{c.industry}</p>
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
