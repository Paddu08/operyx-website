import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { HomeCTA } from "@/components/home/HomeCTA";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { LinkGrid } from "@/components/shared/LinkGrid";
import { getIndustry, industries } from "@/content/industries";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const item = getIndustry(slug);
  if (!item) return {};
  return pageMetadata({ title: `AI for ${item.name}`, description: item.summary, path: `/industries/${slug}` });
}

export default async function IndustryPage({ params }: PageProps) {
  const item = getIndustry((await params).slug);
  if (!item) notFound();
  const related = item.services.flatMap((s) => getService(s) ?? []);

  return (
    <>
      <Breadcrumbs items={[{ name: "Industries", path: "/industries" }, { name: item.name, path: `/industries/${item.slug}` }]} />
      <PageHero
        eyebrow="Industries"
        title={`AI for ${item.name}`}
        description={item.summary}
        cta={{ href: "/contact", label: "Discuss Your AI Project" }}
      />
      <Section>
        <h2 className="text-2xl font-semibold md:text-3xl">Common challenges</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {item.challenges.map((c) => (
            <li key={c} className="border-l-2 border-primary pl-4">{c}</li>
          ))}
        </ul>
      </Section>
      <Section className="section-alt">
        <h2 className="text-2xl font-semibold md:text-3xl">Where AI can help</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {item.useCases.map((u) => (
            <GlassCard key={u.title} hover={false}>
              <h3 className="font-semibold">{u.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{u.desc}</p>
            </GlassCard>
          ))}
        </div>
        <h2 className="mt-12 text-2xl font-semibold">What to plan for</h2>
        <p className="mt-3 max-w-3xl text-muted-foreground">{item.considerations}</p>
      </Section>
      <Section>
        <h2 className="mb-8 text-2xl font-semibold md:text-3xl">Related services</h2>
        <LinkGrid level="h3" items={related.map((s) => ({ href: `/services/${s.slug}`, title: s.name, desc: s.summary }))} />
      </Section>
      <HomeCTA />
    </>
  );
}
