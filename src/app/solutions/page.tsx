import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { HomeCTA } from "@/components/home/HomeCTA";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { LinkGrid } from "@/components/shared/LinkGrid";
import { solutions } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AI Solutions",
  description: "Enterprise copilots, document intelligence, clinical documentation, revenue cycle automation and supply chain intelligence.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Solutions", path: "/solutions" }]} />
      <PageHero
        eyebrow="Solutions"
        title="AI solutions for specific business problems"
        description="Solution patterns we adapt to your processes, data and systems."
      />
      <Section>
        <LinkGrid
          items={[
            ...solutions.map((s) => ({ href: `/solutions/${s.slug}`, title: s.name, desc: s.summary })),
            { href: "/solutions/supply-chain-ai", title: "Supply Chain Intelligence", desc: "Ranked exceptions, inventory recommendations and playbooks for logistics and manufacturing networks." },
            { href: "/solutions/healthcare-ai", title: "Healthcare AI", desc: "Clinical documentation and care operations with human review." },
          ]}
        />
      </Section>
      <HomeCTA />
    </>
  );
}
