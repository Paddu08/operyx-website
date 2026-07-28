import Link from "next/link";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { Boxes, Brain, Cloud, Eye, Lock, Network } from "lucide-react";

const pillars = [
  { icon: Brain, title: "Foundation models", desc: "Curated model routing for latency, cost, and domain fit." },
  { icon: Network, title: "Agents", desc: "Task agents with tools, memory, and escalation policies." },
  { icon: Boxes, title: "RAG", desc: "Governed retrieval over approved enterprise knowledge." },
  { icon: Lock, title: "Security", desc: "Encryption, RBAC, and audit-ready action trails." },
  { icon: Eye, title: "Observability", desc: "Traces, evaluations, and SLO dashboards." },
  { icon: Cloud, title: "Multi-cloud", desc: "Deploy where your data gravity already lives." },
];

export function PlatformTeaser() {
  return (
    <Section className="bg-[var(--navy)]/5 dark:bg-white/[0.02]">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-emerald">
          Platform
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">
          An AI foundation built for production, not prototypes.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Operyx Platform unifies models, agents, retrieval, and security controls—
          with technology partners including{" "}
          {siteConfig.partners.map((p) => p.name).join(" and ")}.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05}>
            <GlassCard>
              <p.icon className="h-5 w-5 text-cyan" />
              <h3 className="mt-3 font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
      <div className="mt-8">
        <Button asChild variant="secondary">
          <Link href="/platform">See platform architecture</Link>
        </Button>
      </div>
    </Section>
  );
}
