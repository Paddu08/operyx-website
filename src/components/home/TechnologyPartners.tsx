import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { GlassCard } from "@/components/primitives/GlassCard";
import { siteConfig } from "@/lib/site";

export function TechnologyPartners() {
  return (
    <Section className="py-12 md:py-14">
      <Reveal>
        <p className="text-center text-sm font-medium uppercase tracking-[0.18em] text-primary">
          Technology partners
        </p>
        <h2 className="mt-3 text-center text-2xl font-semibold md:text-3xl">
          Built to integrate with modern data platforms
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-muted-foreground">
          Partner brands — not customers. Operyx works alongside leading
          lakehouse and analytics platforms.
        </p>
      </Reveal>
      <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
        {siteConfig.partners.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06}>
            <GlassCard className="flex min-h-[96px] flex-col items-center justify-center text-center">
              <span className="text-2xl font-semibold tracking-tight">
                {p.name}
              </span>
              <span className="mt-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {p.role}
              </span>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
