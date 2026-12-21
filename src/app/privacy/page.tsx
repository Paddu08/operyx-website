import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name} — how we handle information on operyxai.com and in our services.`,
  path: "/privacy",
});

const sections = [
  {
    title: "Who we are",
    body: `${siteConfig.legalName} ("Operyx AI," "we," "us") provides custom AI and enterprise engineering services. Our registered office is in Chennai, Tamil Nadu, India. Contact: ${siteConfig.email}.`,
  },
  {
    title: "Information we collect",
    body: "When you visit our website, request a demo, or contact us, we may collect information you provide (such as name, email, company, country, project details and message content), how you reached us (landing page, referring site and campaign tags) and standard technical data (such as IP address, browser type, and pages viewed) through cookies or similar technologies where applicable. Analytics cookies are used only if you accept them. Do not send patient or other sensitive personal information through our website forms.",
  },
  {
    title: "How we use information",
    body: "We use collected information to respond to inquiries, deliver demos and services, improve our website and products, communicate with you about Operyx AI offerings, and meet legal or security obligations. We do not sell personal information.",
  },
  {
    title: "Data retention & security",
    body: "We retain information only as long as needed for the purposes described above or as required by law. We apply reasonable administrative, technical, and organizational measures to protect information, consistent with the nature of our services.",
  },
  {
    title: "Third parties",
    body: "We use service providers, including Web3Forms to deliver website enquiries, and may use hosting, email and analytics providers, which process data on our behalf under contractual safeguards. Our technology partners (e.g., data platform integrations) are distinct from customer relationships and are referenced only as integration partners.",
  },
  {
    title: "Your rights",
    body: "Depending on your location, you may have rights to access, correct, delete, or restrict processing of your personal information, or to object to certain processing. Contact us at the email above to exercise applicable rights.",
  },
  {
    title: "Updates",
    body: "We may update this policy from time to time. Material changes will be reflected on this page with an updated effective date. Continued use of our website after changes constitutes acceptance of the revised policy.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${siteConfig.name} collects, uses, and protects information.`}
      />
      <Section>
        <p className="text-sm text-muted-foreground">
          Effective date: July 28, 2026 · Last updated: December 21, 2026
        </p>
        <div className="mt-10 space-y-10">
          {sections.map((section, i) => (
            <Reveal key={section.title} delay={i * 0.03}>
              <div>
                <h2 className="text-lg font-semibold">{section.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {section.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-12 text-sm text-muted-foreground">
            Questions? Contact{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-primary hover:underline"
            >
              {siteConfig.email}
            </a>
            . See also our{" "}
            <Link href="/terms" className="text-primary hover:underline">
              Terms of Service
            </Link>
            .
          </p>
        </Reveal>
      </Section>
    </>
  );
}
