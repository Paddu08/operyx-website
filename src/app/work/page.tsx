import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { HomeCTA } from "@/components/home/HomeCTA";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { LinkGrid } from "@/components/shared/LinkGrid";
import { caseStudies } from "@/content/case-studies";
import { clientEngagements, technicalShowcases } from "@/content/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work: Engagements, Demonstrations & Showcases",
  description: "Client engagements, solution demonstrations and technical showcases from Operyx AI, clearly separated and labelled.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Work", path: "/work" }]} />
      <PageHero
        eyebrow="Work"
        title="Client work and demonstrations, kept separate"
        description="Each item says whether it is a client engagement, a solution demonstration or a technical showcase."
      />
      <Section id="client-engagements" className="scroll-mt-16">
        <h2 className="text-2xl font-semibold md:text-3xl">Verified client engagements</h2>
        {clientEngagements.length > 0 ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {clientEngagements.map((c) => (
              <GlassCard key={c.title} hover={false}>
                <h3 className="font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.summary}</p>
              </GlassCard>
            ))}
          </div>
        ) : (
          <p className="mt-4 max-w-2xl text-muted-foreground">
            We publish client work only with the client&apos;s documented approval. Contact us to discuss experience
            relevant to your project.
          </p>
        )}
      </Section>
      <Section id="solution-demos" className="scroll-mt-16 section-alt">
        <h2 className="text-2xl font-semibold md:text-3xl">Solution demonstrations</h2>
        <p className="mb-8 mt-3 max-w-2xl text-muted-foreground">
          Illustrative scenarios that show how a solution could work. They are not client projects, and any figures are
          sample values.
        </p>
        <LinkGrid level="h3" items={caseStudies.map((c) => ({ href: `/case-studies/${c.slug}`, title: c.title, desc: c.summary }))} />
      </Section>
      <Section id="technical-showcases" className="scroll-mt-16">
        <h2 className="text-2xl font-semibold md:text-3xl">Technical showcases</h2>
        <p className="mt-3 text-muted-foreground">Reference patterns we use when designing systems.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {technicalShowcases.map((t) => (
            <GlassCard key={t.title} hover={false}>
              <h3 className="font-semibold">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
              <p className="mt-4 text-sm font-medium">{t.flow}</p>
            </GlassCard>
          ))}
        </div>
      </Section>
      <HomeCTA />
    </>
  );
}
