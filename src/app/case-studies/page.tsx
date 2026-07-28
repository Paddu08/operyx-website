import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Reveal } from "@/components/primitives/Reveal";
import { caseStudies } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Anonymous enterprise AI outcomes across healthcare and supply chain — illustrative demo values, no customer brand names.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Anonymous enterprise outcomes"
        description="Illustrative scenarios showing how Operyx AI delivers production-grade results. No real or invented customer brand names. ROI figures are labeled illustrative / demo values."
      />
      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study, i) => (
            <Reveal key={study.slug} delay={i * 0.04}>
              <Link href={`/case-studies/${study.slug}`} className="block h-full">
                <GlassCard className="flex h-full flex-col">
                  <p className="text-xs uppercase tracking-[0.14em] text-cyan">
                    {study.industry}
                  </p>
                  <h2 className="mt-2 text-lg font-semibold">{study.title}</h2>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {study.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {study.outcomes.slice(0, 2).map((outcome) => (
                      <span
                        key={outcome.label}
                        className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {outcome.label}: {outcome.value}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm font-medium text-primary">
                    Read case study →
                  </p>
                </GlassCard>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-muted-foreground">
          All outcome metrics are {caseStudies[0]?.roiNote ?? "Illustrative / demo values"}.
        </p>
      </Section>
    </>
  );
}
