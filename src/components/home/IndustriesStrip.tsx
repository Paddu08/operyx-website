import Link from "next/link";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { GlassCard } from "@/components/primitives/GlassCard";

const industries = [
  "Healthcare providers",
  "Life sciences & pharma",
  "Logistics & 3PL",
  "Manufacturing",
  "Retail distribution",
  "Enterprise supply networks",
];

export function IndustriesStrip() {
  return (
    <Section>
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-royal">
              Industries
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Where Operyx creates outcomes
            </h2>
          </div>
          <Link href="/industries" className="text-sm font-medium text-primary">
            View all industries →
          </Link>
        </div>
      </Reveal>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((name, i) => (
          <Reveal key={name} delay={i * 0.04}>
            <GlassCard className="py-4">
              <p className="font-medium">{name}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
