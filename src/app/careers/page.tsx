import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/ui/button";
import { careers } from "@/content/careers";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Operyx AI — build production agents, platforms, and enterprise solutions for healthcare and supply chain.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Help enterprises ship AI that lasts"
        description="We're a small, focused team building secure, observable AI for regulated industries. If you care about production quality over demo polish, we'd like to hear from you."
      />

      <Section>
        <div className="space-y-4">
          {careers.map((role, i) => (
            <Reveal key={role.id} delay={i * 0.05}>
              <GlassCard className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold">{role.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {role.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-2.5 py-1 text-xs text-muted-foreground">
                      {role.location}
                    </span>
                    <span className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-2.5 py-1 text-xs text-muted-foreground">
                      {role.type}
                    </span>
                  </div>
                </div>
                <Button asChild variant="secondary" className="shrink-0">
                  <a
                    href={`mailto:${siteConfig.email}?subject=Application: ${encodeURIComponent(role.title)}`}
                  >
                    <Mail className="h-4 w-4" />
                    Apply via email
                  </a>
                </Button>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="py-10 md:py-14">
        <Reveal>
          <GlassCard className="text-center" hover={false}>
            <h2 className="text-xl font-semibold">Don&apos;t see your role?</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
              Send your resume and a note about what you want to build to our
              founders. We read every message.
            </p>
            <Button asChild className="mt-6">
              <a href={`mailto:${siteConfig.email}?subject=Operyx AI Careers Inquiry`}>
                {siteConfig.email}
              </a>
            </Button>
          </GlassCard>
        </Reveal>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Operyx AI is a {siteConfig.trust.dpiit.toLowerCase()}.{" "}
          <Link href="/company" className="text-primary hover:underline">
            Learn about the company →
          </Link>
        </p>
      </Section>
    </>
  );
}
