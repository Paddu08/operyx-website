import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/ui/button";
import {
  caseStudies,
  getCaseStudy,
} from "@/content/case-studies";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case Study" };

  return pageMetadata({
    title: study.title,
    description: study.summary,
    path: `/case-studies/${slug}`,
    type: "website",
  });
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <Breadcrumbs items={[{ name: "Demonstrations", path: "/case-studies" }, { name: study.title, path: `/case-studies/${study.slug}` }]} />
      <PageHero
        eyebrow={study.industry}
        title={study.title}
        description={study.summary}
        cta={{ href: "/contact", label: "Discuss a similar rollout" }}
      />

      <Section className="py-10 md:py-14">
        <Reveal>
          <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-200">
            This is a solution demonstration, not a client engagement. Figures are{" "}
            <span className="font-semibold">{study.roiNote}</span>.
          </div>
        </Reveal>
      </Section>

      <Section className="py-0 md:py-4">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <GlassCard hover={false}>
              <h2 className="text-lg font-semibold">Challenge</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {study.challenge}
              </p>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.05}>
            <GlassCard hover={false}>
              <h2 className="text-lg font-semibold">Solution</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {study.solution}
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      <Section className="py-10 md:py-14">
        <Reveal>
          <h2 className="text-2xl font-semibold">Approach</h2>
          <ul className="mt-6 space-y-3">
            {study.approach.map((step, i) => (
              <li
                key={step}
                className="flex gap-3 text-sm text-muted-foreground"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-xs font-semibold text-white">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section className="py-0 md:py-4">
        <Reveal>
          <h2 className="text-2xl font-semibold">Sample outcomes</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {study.roiNote}
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {study.outcomes.map((outcome, i) => (
            <Reveal key={outcome.label} delay={i * 0.05}>
              <GlassCard className="text-center">
                <p className="text-3xl font-semibold text-primary">{outcome.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {outcome.label}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-semibold">Technology stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {study.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-1.5 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-2xl font-semibold">Architecture</h2>
            <GlassCard className="mt-4" hover={false}>
              <p className="font-mono text-sm leading-relaxed text-muted-foreground">
                {study.architecture}
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      <Section className="py-10 md:py-14">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Button asChild variant="outline">
              <Link href="/case-studies">← All demonstrations</Link>
            </Button>
            <Button asChild>
              <Link href="/contact">Discuss Your AI Project</Link>
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
