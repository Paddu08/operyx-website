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
import { resources, getResource } from "@/content/resources";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return { title: "Resource" };

  return pageMetadata({
    title: resource.title,
    description: resource.excerpt,
    path: `/resources/${slug}`,
    type: "article",
  });
}

export default async function ResourceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  return (
    <>
      <Breadcrumbs items={[{ name: "Resources", path: "/resources" }, { name: resource.title, path: `/resources/${resource.slug}` }]} />
      <PageHero
        eyebrow={resource.type}
        title={resource.title}
        description={resource.excerpt}
      />

      <Section>
        <GlassCard hover={false}>
          <ul className="space-y-4">
            {resource.body.map((item, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <li className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                  {item}
                </li>
              </Reveal>
            ))}
          </ul>
        </GlassCard>
      </Section>

      <Section className="py-10 md:py-14">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Button asChild variant="outline">
              <Link href="/resources">← All resources</Link>
            </Button>
            <Button asChild>
              <Link href="/contact">Talk to our team</Link>
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
