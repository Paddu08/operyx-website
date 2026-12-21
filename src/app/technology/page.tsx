import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { HomeCTA } from "@/components/home/HomeCTA";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Partnerships } from "@/components/shared/Partnerships";
import { TechnologyGroups } from "@/components/shared/TechnologyGroups";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technology: AI Models, Cloud & Data Platforms",
  description: "The AI models, cloud platforms, data platforms, APIs and analytics tools Operyx AI uses, including Snowflake and Databricks.",
  path: "/technology",
});

export default function TechnologyPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Technology", path: "/technology" }]} />
      <PageHero
        eyebrow="Technology"
        title="Technology chosen for the problem"
        description="We select models, clouds and data platforms around your requirements and the systems you already run."
      />
      <Section>
        <h2 className="text-2xl font-semibold md:text-3xl">Technology expertise</h2>
        <TechnologyGroups />
      </Section>
      <Partnerships detailed />
      <Section className="section-alt">
        <h2 className="text-2xl font-semibold md:text-3xl">Data platforms and custom AI, working together</h2>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          Snowflake and Databricks provide governed data. Custom AI applications and agents use that data to answer
          questions, prepare decisions and run workflows. Enterprise integrations then carry approved results back to
          CRM, ERP and other business systems.
        </p>
        <Link href="/platform" className="mt-5 inline-block font-medium text-primary hover:underline">
          See our reference architecture
        </Link>
      </Section>
      <HomeCTA />
    </>
  );
}
