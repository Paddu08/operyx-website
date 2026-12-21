import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: `Terms of service for ${siteConfig.name} website and related offerings.`,
  path: "/terms",
});

const sections = [
  {
    title: "Agreement",
    body: `By accessing operyxai.com or engaging with ${siteConfig.legalName} ("Operyx AI"), you agree to these Terms of Service. If you do not agree, do not use our website or services.`,
  },
  {
    title: "Services & website",
    body: "Our website provides information about Operyx AI products and services. Specific commercial terms, scope, and data processing obligations are governed by separate agreements executed with customers. Nothing on this site constitutes a binding offer unless expressly stated in a signed contract.",
  },
  {
    title: "Acceptable use",
    body: "You may not misuse our website or services, attempt unauthorized access, interfere with operation, scrape content in violation of applicable law, or use Operyx AI materials to misrepresent affiliation or endorsements.",
  },
  {
    title: "Intellectual property",
    body: "Operyx AI retains all rights in its software, documentation, branding, and website content unless otherwise agreed in writing. Limited permission is granted to view and download content for personal or internal business evaluation.",
  },
  {
    title: "Disclaimers",
    body: "Website content, case studies, and illustrative metrics are provided for general information. Outcome figures labeled illustrative / demo values are not guarantees of future results. We do not claim certifications (such as SOC 2, ISO, or HITRUST) unless independently attained and explicitly disclosed.",
  },
  {
    title: "Limitation of liability",
    body: "To the fullest extent permitted by law, Operyx AI shall not be liable for indirect, incidental, special, or consequential damages arising from use of the website. Our aggregate liability for website-related claims is limited as permitted under applicable law.",
  },
  {
    title: "Governing law",
    body: "These terms are governed by the laws of India, without regard to conflict-of-law principles. Disputes shall be subject to the exclusive jurisdiction of courts in Chennai, Tamil Nadu, unless otherwise required by mandatory law.",
  },
  {
    title: "Contact",
    body: `For questions about these terms, contact ${siteConfig.email} or write to our registered office in Chennai, Tamil Nadu, India.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description={`Terms governing use of the ${siteConfig.name} website and related materials.`}
      />
      <Section>
        <p className="text-sm text-muted-foreground">
          Effective date: July 28, 2026 · Last updated: July 28, 2026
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
            See also our{" "}
            <Link href="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </Reveal>
      </Section>
    </>
  );
}
