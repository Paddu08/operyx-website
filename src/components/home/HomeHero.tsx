import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/primitives/Container";
import { siteConfig } from "@/lib/site";
import { HeroVisual } from "./hero/HeroVisual";

const capabilities = ["AI Engineering", "Intelligent Automation", "Voice AI", "Data Engineering"];

export function HomeHero() {
  return (
    <section>
      <Container className="grid items-center gap-10 py-12 lg:grid-cols-[55fr_45fr] lg:gap-14 lg:py-20">
        <div>
          <p className="text-sm font-semibold text-primary">CUSTOM AI SOLUTIONS &amp; ENTERPRISE ENGINEERING</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
            <span className="block">Your Business.</span>
            <span className="block">Your Challenges.</span>
            <span className="block text-primary">Our AI Engineering.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            We design, build and deploy customized AI solutions that transform how businesses operate.
          </p>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
            From intelligent AI agents and voice automation to enterprise data platforms, we turn complex business
            requirements into scalable technology solutions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact">Discuss Your AI Project</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">{siteConfig.trust.dpiit}, Chennai, India</p>
        </div>
        <HeroVisual />
      </Container>
      <div className="bg-[#101B35] text-white">
        <Container>
          <ul className="grid grid-cols-2 gap-4 py-6 text-center font-semibold lg:grid-cols-4">
            {capabilities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
