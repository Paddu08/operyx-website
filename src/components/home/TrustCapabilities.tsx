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
    title: "Requirements first",
    desc: "Privacy, regulatory and hosting needs are scoped with your team for each project.",
  },
  {
    icon: FileKey2,
    title: "Data minimisation",
    desc: "We agree what data is needed, who can access it and how long it is kept.",
  },
  {
    icon: UserRoundCheck,
    title: "Human-in-the-loop",
    desc: "Review steps for decisions where an error would matter most.",
  },
  {
    icon: Fingerprint,
    title: "Access and encryption",
    desc: "Role-based access and encryption options, specified in the solution design.",
  },
  {
    icon: Workflow,
    title: "Audit logs",
    desc: "Logging of AI-assisted actions can be included where you need traceability.",
  },
  {
    icon: BadgeCheck,
    title: siteConfig.trust.dpiit,
    desc: "Operyx AI Solutions Pvt Ltd is based in Chennai, Tamil Nadu, India.",
  },
];

export function TrustCapabilities() {
  return (
    <Section id="trust">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
          Security & governance
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">
          Controls agreed for each project
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          The right controls depend on your data, users and regulations. We define
          them during design. We do not claim compliance certifications on this site.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.04}>
            <GlassCard>
              <c.icon className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
