import Link from "next/link";
import { Section } from "@/components/primitives/Section";
import { LinkGrid } from "@/components/shared/LinkGrid";

const cards = [
  { href: "/services/custom-ai-development", title: "Custom AI & Agentic AI", desc: "Applications, copilots and agents built around your processes, with evaluation and human escalation." },
  { href: "/services/voice-ai-development", title: "Enterprise Voice AI", desc: "Inbound and outbound voice agents for support, reception, appointments and sales qualification." },
  { href: "/services/ai-workflow-automation", title: "AI Workflow Automation", desc: "Documents, approvals and processes automated with AI judgment and fixed rules." },
  { href: "/services/healthcare-ai", title: "Healthcare AI", desc: "Medical scribe, SOAP notes, coding support and revenue cycle workflows for staff review." },
  { href: "/services/data-engineering", title: "AI & Data Engineering", desc: "Snowflake, Databricks, pipelines, BI and data platforms ready for AI." },
  { href: "/services/supply-chain-ai", title: "Supply Chain Intelligence", desc: "Forecasting, inventory, logistics and maintenance decisions made earlier." },
];

export function ServicesOverview() {
  return (
    <Section id="services" className="section-alt">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl font-semibold md:text-4xl">What we build</h2>
        <Link href="/services" className="font-medium text-primary hover:underline">
          View all services
        </Link>
      </div>
      <LinkGrid level="h3" items={cards} />
    </Section>
  );
}
