import Link from "next/link";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { GlassCard } from "@/components/primitives/GlassCard";
import { caseStudies } from "@/content/case-studies";

export function CaseStudyTeasers() {
  const teasers = caseStudies.slice(0, 3);
  return (
    <Section>
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-royal">
              Case studies
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Anonymous enterprise outcomes
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              No real or invented customer brand names. ROI figures are labeled
              illustrative / demo values.
            </p>
          </div>
          <Link href="/case-studies" className="text-sm font-medium text-primary">
            All case studies →
          </Link>
        </div>
      </Reveal>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {teasers.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.05}>
            <Link href={`/case-studies/${c.slug}`}>
              <GlassCard className="h-full">
                <p className="text-xs uppercase tracking-[0.14em] text-cyan">
                  {c.industry}
                </p>
                <h3 className="mt-2 text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.summary}</p>
              </GlassCard>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
