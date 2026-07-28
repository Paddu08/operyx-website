import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { GlassCard } from "@/components/primitives/GlassCard";
import { siteConfig } from "@/lib/site";
import {
  BadgeCheck,
  FileKey2,
  Fingerprint,
  ShieldCheck,
  UserRoundCheck,
  Workflow,
} from "lucide-react";

const capabilities = [
  {
    icon: ShieldCheck,
    title: "HIPAA-aligned architecture",
    desc: "Controls designed for protected health information workflows.",
  },
  {
    icon: FileKey2,
    title: "GDPR-aware design",
    desc: "Data minimization, access boundaries, and retention-minded pipelines.",
  },
  {
    icon: UserRoundCheck,
    title: "Human-in-the-loop",
    desc: "Mandatory review paths for high-impact recommendations.",
  },
  {
    icon: Fingerprint,
    title: "RBAC & encryption",
    desc: "Least privilege identities with encrypted transit and storage.",
  },
  {
    icon: Workflow,
    title: "Audit logs",
    desc: "Traceable model-assisted actions for operators and auditors.",
  },
  {
    icon: BadgeCheck,
    title: siteConfig.trust.dpiit,
    desc: "Recognized Indian startup registration — a verified trust signal.",
  },
];

export function TrustCapabilities() {
  return (
    <Section id="trust">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-emerald">
          Trust & compliance
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">
          Capability language you can trust—no invented seals.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          We describe architectural capabilities clearly. We do not claim SOC 2,
          ISO, or HITRUST unless independently attained and disclosed.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.04}>
            <GlassCard>
              <c.icon className="h-5 w-5 text-emerald" />
              <h3 className="mt-3 font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
