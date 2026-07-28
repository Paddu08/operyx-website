import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/ui/button";
import { TechnologyPartners } from "@/components/home/TechnologyPartners";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Company",
  description:
    "About Operyx AI — enterprise AI for healthcare and supply chain, DPIIT registered startup based in Chennai, India.",
};

const values = [
  {
    title: "Production first",
    desc: "We ship systems operators trust — observability, HITL, and governance from day one.",
  },
  {
    title: "Honest capability language",
    desc: "We describe architectural controls clearly. No invented compliance seals or customer logos.",
  },
  {
    title: "Industry depth",
    desc: "Healthcare and supply chain workflows demand domain-aware agents, not generic chatbots.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="Building enterprise AI that survives production"
        description={siteConfig.description}
        cta={{ href: "/request-demo", label: "Request a demo" }}
      />

      <Section>
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
            <BadgeCheck className="h-4 w-4" />
            {siteConfig.trust.dpiit}
          </div>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal delay={0.05}>
            <h2 className="text-2xl font-semibold">Our mission</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Operyx AI helps regulated healthcare organizations and complex supply
              networks deploy AI that is secure, observable, and accountable. We
              combine foundation models, retrieval, and agent runtimes with
              human-in-the-loop controls — so teams move faster without sacrificing
              trust.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We are a {siteConfig.trust.dpiit.toLowerCase()}, headquartered in
              Chennai with global delivery capability. Our platform integrates with
              modern data infrastructure through technology partnerships — partner
              brands, not customer references.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <GlassCard hover={false}>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
                <div>
                  <h3 className="font-semibold">Registered office</h3>
                  {siteConfig.address.lines.map((line) => (
                    <p key={line} className="mt-1 text-sm text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
              <div className="mt-6 border-t border-[var(--glass-border)] pt-6">
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Email:</span>{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-primary hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Phone:</span>{" "}
                  <a
                    href={siteConfig.phoneHref}
                    className="text-primary hover:underline"
                  >
                    {siteConfig.phone}
                  </a>
                </p>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      <Section className="py-10 md:py-14">
        <Reveal>
          <h2 className="text-2xl font-semibold">What we stand for</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {values.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.05}>
              <GlassCard className="h-full">
                <h3 className="font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.desc}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <TechnologyPartners />

      <Section>
        <Reveal>
          <div className="rounded-3xl border border-[var(--glass-border)] bg-[var(--glass)] p-10 text-center md:p-14">
            <h2 className="text-2xl font-semibold md:text-3xl">
              Let&apos;s talk about your roadmap
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Book a demo or reach out for an architecture conversation tailored to
              your healthcare or supply chain workflows.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/request-demo">Request demo</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Contact us</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
