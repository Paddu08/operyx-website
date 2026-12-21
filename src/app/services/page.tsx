import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { HomeCTA } from "@/components/home/HomeCTA";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { LinkGrid } from "@/components/shared/LinkGrid";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AI & Data Engineering Services",
  description: "Custom AI, agentic AI, voice AI, workflow automation, healthcare AI, data engineering and supply chain AI services.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
      <PageHero
        eyebrow="Services"
        title="From business problem to production-ready AI"
        description="One accountable implementation partner for custom AI, automation and enterprise data platforms."
        cta={{ href: "/contact", label: "Discuss Your AI Project" }}
      />
      <Section>
        <LinkGrid items={services.map((s) => ({ href: `/services/${s.slug}`, title: s.name, desc: s.summary }))} />
      </Section>
      <HomeCTA />
    </>
  );
}
