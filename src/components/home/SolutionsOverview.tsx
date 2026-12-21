import Link from "next/link";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { GradientBorder } from "@/components/primitives/GradientBorder";
import { Activity, Truck } from "lucide-react";

export function SolutionsOverview() {
  return (
    <Section id="solutions">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
          Solutions
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
          Two domains. One enterprise AI standard.
        </h2>
      </Reveal>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <Reveal>
          <Link href="/solutions/healthcare-ai" className="block h-full">
            <GradientBorder className="h-full">
              <Activity className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-2xl font-semibold">Healthcare AI</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Clinical documentation, care operations, and quality workflows
                with HIPAA-aligned architecture and human-in-the-loop controls.
              </p>
              <span className="mt-6 inline-block text-sm font-medium text-primary">
                Explore Healthcare AI →
              </span>
            </GradientBorder>
          </Link>
        </Reveal>
        <Reveal delay={0.08}>
          <Link href="/solutions/supply-chain-ai" className="block h-full">
            <GradientBorder className="h-full">
              <Truck className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-2xl font-semibold">Supply Chain AI</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Demand sensing, inventory intelligence, and exception playbooks
                for multi-tier logistics and manufacturing networks.
              </p>
              <span className="mt-6 inline-block text-sm font-medium text-primary">
                Explore Supply Chain AI →
              </span>
            </GradientBorder>
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
