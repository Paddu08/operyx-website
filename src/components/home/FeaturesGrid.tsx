import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Cpu, Layers, Plug, ShieldCheck, Target, Workflow } from "lucide-react";

const features = [
  { icon: Target, title: "Business-first design", desc: "We start with the problem and how success will be judged." },
  { icon: Layers, title: "Custom architecture", desc: "Designed around your processes, data and constraints." },
  { icon: Cpu, title: "AI, data and cloud expertise", desc: "One team covers models, pipelines and infrastructure." },
  { icon: Plug, title: "Enterprise integration", desc: "Solutions connect to the systems your teams already use." },
  { icon: ShieldCheck, title: "Security and governance by design", desc: "Access, review and data handling are agreed before build." },
  { icon: Workflow, title: "End-to-end implementation", desc: "One accountable partner from discovery to support." },
];

export function FeaturesGrid() {
  return (
    <Section>
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
          Why Operyx
        </p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
          One accountable partner for AI that has to work
        </h2>
      </Reveal>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.05}>
            <GlassCard className="flex gap-4">
              <f.icon className="mt-1 h-5 w-5 shrink-0 text-primary" />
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
