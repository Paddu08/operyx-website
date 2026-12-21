import { HomeHero } from "@/components/home/HomeHero";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { FeaturesGrid } from "@/components/home/FeaturesGrid";
import { IndustriesStrip } from "@/components/home/IndustriesStrip";
import { CaseStudyTeasers } from "@/components/home/CaseStudyTeasers";
import { TrustCapabilities } from "@/components/home/TrustCapabilities";
import { HomeCTA } from "@/components/home/HomeCTA";
import { Section } from "@/components/primitives/Section";
import { Methodology } from "@/components/shared/Methodology";
import { Partnerships } from "@/components/shared/Partnerships";
import { TechnologyGroups } from "@/components/shared/TechnologyGroups";
import { siteConfig } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Operyx AI | Custom AI Development & Enterprise Automation",
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ServicesOverview />
      <Partnerships />
      <FeaturesGrid />
      <Methodology />
      <IndustriesStrip />
      <CaseStudyTeasers />
      <Section className="section-alt">
        <h2 className="text-3xl font-semibold md:text-4xl">Technology ecosystem</h2>
        <TechnologyGroups />
      </Section>
      <TrustCapabilities />
      <HomeCTA />
    </>
  );
}
