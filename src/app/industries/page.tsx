import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { LinkGrid } from "@/components/shared/LinkGrid";
import { industries } from "@/content/industries";

export const metadata = pageMetadata({
  title: "Industries",
  description: "AI use cases for healthcare, insurance, banking, retail, manufacturing, telecoms, government, travel, logistics and education.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="AI for the way your industry works"
        description="Explore common challenges, use cases and planning points for ten industries."
      />
      <Section>
        <LinkGrid items={industries.map((i) => ({ href: `/industries/${i.slug}`, title: i.name, desc: i.summary }))} />
      </Section>
    </>
  );
}
