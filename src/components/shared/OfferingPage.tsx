import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { HomeCTA } from "@/components/home/HomeCTA";
import { getCaseStudy } from "@/content/case-studies";
import type { Offering } from "@/content/services";
import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";
import { Methodology } from "./Methodology";
import { Partnerships } from "./Partnerships";

/** Template shared by every service and solution page. */
export function OfferingPage({ item, group }: { item: Offering; group: "services" | "solutions" }) {
  const path = `/${group}/${item.slug}`;
  const demo = item.demoSlug ? getCaseStudy(item.demoSlug) : undefined;
  const groupName = group === "services" ? "Services" : "Solutions";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: item.name,
          description: item.metaDescription,
          url: absoluteUrl(path),
          provider: { "@type": "Organization", name: siteConfig.legalName, url: absoluteUrl("/") },
        }}
      />
      <Breadcrumbs items={[{ name: groupName, path: `/${group}` }, { name: item.name, path }]} />
      <PageHero
        eyebrow={item.name}
        title={item.headline}
        description={item.summary}
        cta={{ href: "/contact", label: "Discuss Your AI Project" }}
      />

      <Section>
        <h2 className="text-2xl font-semibold md:text-3xl">The problems we solve</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {item.problems.map((p) => (
            <li key={p} className="border-l-2 border-primary pl-4 leading-relaxed">{p}</li>
          ))}
        </ul>
      </Section>

      <Section className="section-alt">
        <h2 className="text-2xl font-semibold md:text-3xl">What we build</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {item.builds.map((b) => (
            <GlassCard key={b.title} hover={false}>
              <h3 className="font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-semibold md:text-3xl">Example workflow</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-5">
          {item.workflow.map((w, i) => (
            <li key={w.label} className="relative rounded-2xl bg-[#101B35] p-5 text-white">
              <span className="text-sm font-semibold text-[#12B8C5]">{i + 1}</span>
              <h3 className="mt-2 font-semibold">{w.label}</h3>
              <p className="mt-2 text-sm text-slate-300">{w.detail}</p>
              {i < item.workflow.length - 1 && (
                <ArrowRight className="absolute -right-3.5 top-1/2 z-10 hidden h-3 w-3 text-primary md:block" aria-hidden />
              )}
            </li>
          ))}
        </ol>
      </Section>

      {item.showPartners && <Partnerships detailed showCta={false} />}

      <Section className="section-alt">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Integrations</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Typical technologies and systems. We confirm the right set during discovery.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {item.integrations.map((t) => (
                <li key={t} className="rounded-full border border-border px-3 py-1.5 text-sm">{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Security and governance</h2>
            <ul className="mt-5 space-y-3">
              {item.governance.map((g) => (
                <li key={g} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Methodology />

      {demo && (
        <Section className="section-alt">
          <p className="text-sm font-medium text-primary">Solution demonstration, not a client engagement</p>
          <h2 className="mt-2 text-2xl font-semibold">{demo.title}</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{demo.summary}</p>
          <Link href={`/case-studies/${demo.slug}`} className="mt-4 inline-block font-medium text-primary hover:underline">
            View the demonstration
          </Link>
        </Section>
      )}

      <Section>
        <h2 className="text-2xl font-semibold md:text-3xl">Frequently asked questions</h2>
        <div className="mt-6 max-w-3xl divide-y divide-border">
          {item.faqs.map((f) => (
            <details key={f.q} className="py-4">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-3 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>
      <HomeCTA />
    </>
  );
}
