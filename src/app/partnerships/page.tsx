import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { ContactForm } from "@/components/forms/ContactForm";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Methodology } from "@/components/shared/Methodology";
import { Partnerships } from "@/components/shared/Partnerships";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "White-Label AI & Implementation Partnerships",
  description: "White-label AI development and implementation partnerships for consulting firms, software companies and technology providers.",
  path: "/partnerships",
});

const models = [
  { title: "White-label AI development", desc: "We build under your brand while you keep the client relationship. Roles, communication and confidentiality are agreed at the start." },
  { title: "Implementation partnership", desc: "We join your project as the AI and data engineering team, working openly beside your consultants and the client." },
  { title: "Specialist capacity", desc: "Add agentic AI, voice AI or data platform engineers to a project that needs them." },
];

const model = [
  "One named delivery lead for each engagement",
  "Scope, ownership and acceptance criteria agreed in writing",
  "India-based delivery with support for international client engagements",
  "Documentation and handover included in the delivery plan",
];

export default function PartnershipsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Partnerships", path: "/partnerships" }]} />
      <PageHero
        eyebrow="Partnerships"
        title="Add AI engineering to your client offering"
        description="We work with consulting firms, software companies and technology providers as a white-label or implementation partner."
        cta={{ href: "#partner-enquiry", label: "Become a Technology Partner" }}
      />
      <Section>
        <h2 className="text-2xl font-semibold md:text-3xl">Ways to work together</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {models.map((m) => (
            <GlassCard key={m.title} hover={false}>
              <h3 className="font-semibold">{m.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{m.desc}</p>
            </GlassCard>
          ))}
        </div>
        <h2 className="mt-14 text-2xl font-semibold">Our delivery model</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {model.map((m) => (
            <li key={m} className="border-l-2 border-primary pl-4">{m}</li>
          ))}
        </ul>
      </Section>
      <Partnerships detailed />
      <Methodology />
      <Section id="partner-enquiry" className="scroll-mt-16 section-alt">
        <div className="mx-auto max-w-3xl">
          <ContactForm kind="partnership" />
        </div>
      </Section>
    </>
  );
}
