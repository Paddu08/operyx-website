import { HomeHero } from "@/components/home/HomeHero";
import { SolutionsOverview } from "@/components/home/SolutionsOverview";
import { PlatformTeaser } from "@/components/home/PlatformTeaser";
import { IndustriesStrip } from "@/components/home/IndustriesStrip";
import { FeaturesGrid } from "@/components/home/FeaturesGrid";
import { TrustCapabilities } from "@/components/home/TrustCapabilities";
import { TechnologyPartners } from "@/components/home/TechnologyPartners";
import { ProductMockups } from "@/components/home/ProductMockups";
import { StatsBand } from "@/components/home/StatsBand";
import { CaseStudyTeasers } from "@/components/home/CaseStudyTeasers";
import { GlobalDelivery } from "@/components/home/GlobalDelivery";
import { HomeCTA } from "@/components/home/HomeCTA";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <SolutionsOverview />
      <PlatformTeaser />
      <IndustriesStrip />
      <FeaturesGrid />
      <TrustCapabilities />
      <TechnologyPartners />
      <ProductMockups />
      <StatsBand />
      <CaseStudyTeasers />
      <GlobalDelivery />
      <HomeCTA />
    </>
  );
}
