import Link from "next/link";
import { BadgeCheck, MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/ui/button";
import { Methodology } from "@/components/shared/Methodology";
import { Partnerships } from "@/components/shared/Partnerships";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Operyx AI Solutions Pvt Ltd is a Chennai-based, DPIIT-registered startup building custom AI and enterprise engineering solutions.",
  path: "/company",
});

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
    desc: "Each industry has its own processes, rules and data. We design for them from the start.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="Your Business. Your Challenges. Our AI Engineering."
        description="Global custom AI solutions and enterprise engineering partner, based in Chennai, India."
        cta={{ href: "/contact", label: "Discuss Your AI Project" }}
      />

      <Section>
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground">
            <BadgeCheck className="h-4 w-4" />
            {siteConfig.trust.dpiit}
          </div>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal delay={0.05}>
            <h2 className="text-2xl font-semibold">About Operyx AI</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Operyx AI Solutions Pvt Ltd is a Chennai-based, DPIIT-registered technology startup focused on building
              customized AI and enterprise engineering solutions. We help businesses move from AI opportunity to
              practical implementation through custom AI applications, intelligent automation, voice solutions and
              modern data platforms. Our approach combines business understanding, production-first engineering,
              integration and human oversight to create solutions aligned with each organisation&apos;s requirements.
            </p>
            <h2 className="mt-8 text-2xl font-semibold">Mission</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              To help organisations deploy useful, secure and accountable AI across critical business workflows — from
              customer engagement and operational automation to clinical documentation and supply chain decisioning.
            </p>
            <h2 className="mt-8 text-2xl font-semibold">Vision</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              A future where businesses can adopt AI with confidence: solutions that are useful, auditable, integrated
              and designed to scale.
            </p>
            <h2 className="mt-8 text-2xl font-semibold">Delivery model</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              India-based delivery with support for international client engagements.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <GlassCard hover={false}>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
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

      <Methodology />
      <Partnerships />

      <Section>
        <Reveal>
          <div className="rounded-3xl border border-[var(--glass-border)] bg-[var(--glass)] p-10 text-center md:p-14">
            <h2 className="text-2xl font-semibold md:text-3xl">
              Let&apos;s talk about your roadmap
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Tell us about the business problem you want to solve.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/contact">Discuss Your AI Project</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/careers">Careers</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
