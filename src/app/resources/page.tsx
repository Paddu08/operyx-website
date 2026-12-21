import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Reveal } from "@/components/primitives/Reveal";
import { resources } from "@/content/resources";

export const metadata = pageMetadata({
  title: "Resources",
  description:
    "Guides, whitepapers, and briefs on healthcare AI readiness, supply chain decisioning, and platform security from Operyx AI.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Guides for production AI teams"
        description="Practical checklists and design patterns for healthcare and supply chain leaders — capability language without invented compliance claims."
      />
      <Section>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource, i) => (
            <Reveal key={resource.slug} delay={i * 0.05}>
              <Link href={`/resources/${resource.slug}`} className="block h-full">
                <GlassCard className="flex h-full flex-col">
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-primary">
                    {resource.type}
                  </span>
                  <h2 className="mt-2 text-lg font-semibold">{resource.title}</h2>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {resource.excerpt}
                  </p>
                  <p className="mt-4 text-sm font-medium text-primary">
                    Read resource →
                  </p>
                </GlassCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
