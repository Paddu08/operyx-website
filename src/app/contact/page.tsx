import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Reveal } from "@/components/primitives/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { AddressActions } from "@/components/contact/AddressActions";
import { siteConfig } from "@/lib/site";
import { Mail, Phone, Globe } from "lucide-react";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Contact ${siteConfig.name} — ${siteConfig.phone}, ${siteConfig.email}, Chennai registered office.`,
  path: "/contact",
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${siteConfig.name}`,
  url: `${siteConfig.url}/contact`,
  mainEntity: {
    "@type": "Organization",
    name: siteConfig.name,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    url: siteConfig.website,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <PageHero
        eyebrow="Contact"
        title="Talk with the Operyx team"
        description="Tell us about a project, a technology partnership or a general question."
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <Reveal>
              <GlassCard hover={false}>
                <div className="space-y-4 text-sm">
                  <a href={siteConfig.phoneHref} className="flex items-center gap-3 hover:text-primary">
                    <Phone className="h-4 w-4 text-primary" />
                    {siteConfig.phone}
                  </a>
                  <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 hover:text-primary">
                    <Mail className="h-4 w-4 text-primary" />
                    {siteConfig.email}
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    className="flex items-center gap-3 hover:text-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Globe className="h-4 w-4 text-primary" />
                    LinkedIn
                  </a>
                </div>
                <div className="mt-6 border-t border-[var(--glass-border)] pt-6">
                  <h2 className="font-semibold">Registered office</h2>
                  {siteConfig.address.lines.map((line) => (
                    <p key={line} className="mt-1 text-sm text-muted-foreground">
                      {line}
                    </p>
                  ))}
                  <AddressActions />
                </div>
              </GlassCard>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="overflow-hidden rounded-2xl border border-[var(--glass-border)]">
                <iframe
                  title="Operyx registered office map"
                  src={siteConfig.address.mapsEmbed}
                  className="map-dark h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.05}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
