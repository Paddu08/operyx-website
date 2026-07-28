import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Cpu, Layers, Sparkles, Zap } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Domain-tuned agents",
    desc: "Healthcare and supply chain workflows with specialty tooling.",
  },
  {
    icon: Layers,
    title: "Composable platform",
    desc: "Reuse security, retrieval, and observability across products.",
  },
  {
    icon: Zap,
    title: "Time-to-value",
    desc: "Phased rollouts with measurable KPIs from the first pilot.",
  },
  {
    icon: Cpu,
    title: "API-first",
    desc: "Integrate with EHR, ERP, WMS, and lakehouse platforms cleanly.",
  },
];

export function FeaturesGrid() {
  return (
    <Section>
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-cyan">
          Why Operyx
        </p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
          Enterprise features without prototype fragility
        </h2>
      </Reveal>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.05}>
            <GlassCard className="flex gap-4">
              <f.icon className="mt-1 h-5 w-5 shrink-0 text-royal" />
              <div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
