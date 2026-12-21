import Link from "next/link";
import { industries } from "@/content/industries";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { GlassCard } from "@/components/primitives/GlassCard";

export function IndustriesStrip() {
  return (
    <Section>
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
              Industries
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Industries we serve
            </h2>
          </div>
          <Link href="/industries" className="text-sm font-medium text-primary">
            View all industries →
          </Link>
        </div>
      </Reveal>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {industries.map(({ name, slug }, i) => (
          <Reveal key={slug} delay={i * 0.04}>
            <Link href={`/industries/${slug}`} className="block h-full">
              <GlassCard className="h-full py-4">
                <h3 className="font-medium">{name}</h3>
              </GlassCard>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
