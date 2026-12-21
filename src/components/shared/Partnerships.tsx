import Link from "next/link";
import { Check } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Button } from "@/components/ui/button";
import { partnerships } from "@/content/company";

/** Snowflake and Databricks partnership content. All claims come from content/company.ts. */
export function Partnerships({ detailed = false, showCta = true }: { detailed?: boolean; showCta?: boolean }) {
  return (
    <Section id="technology-partners">
      <h2 className="max-w-3xl text-3xl font-semibold md:text-4xl">{partnerships.title}</h2>
      <p className="mt-4 max-w-3xl text-muted-foreground">
        {detailed ? partnerships.statement : partnerships.supporting}
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {partnerships.partners.map((p) => (
          <div key={p.id} id={p.id} className="scroll-mt-24">
            <GlassCard hover={false} className="h-full">
              {p.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.logo} alt={`${p.name} partner logo`} width={160} height={40} loading="lazy" className="mb-4 h-10 w-auto" />
              )}
              <h3 className="text-2xl font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm font-medium text-primary">{p.designation}</p>
              <p className="mt-4 text-muted-foreground">{p.outcome}</p>
              {detailed && (
                <ul className="mt-5 space-y-2 text-sm">
                  {p.services.map((s) => (
                    <li key={s} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </GlassCard>
          </div>
        ))}
      </div>
      {showCta && (
        <Button asChild className="mt-8">
          <Link href="/services/data-engineering">Explore Our Data &amp; AI Services</Link>
        </Button>
      )}
    </Section>
  );
}
