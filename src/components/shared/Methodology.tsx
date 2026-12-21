import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { methodology } from "@/content/company";

export function Methodology() {
  return (
    <Section id="methodology">
      <h2 className="text-2xl font-semibold md:text-3xl">How we deliver</h2>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {methodology.map((m, i) => (
          <li key={m.title}>
            <GlassCard hover={false} className="h-full p-5">
              <span className="text-sm font-semibold text-primary">{i + 1}</span>
              <h3 className="mt-2 font-semibold">{m.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{m.desc}</p>
            </GlassCard>
          </li>
        ))}
      </ol>
    </Section>
  );
}
