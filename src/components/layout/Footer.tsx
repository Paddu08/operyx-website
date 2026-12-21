import Link from "next/link";
import { services } from "@/content/services";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/primitives/Container";
import { BadgeCheck } from "lucide-react";

const footerCols = [
  {
    title: "Services",
    links: [
      ...services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Industries", href: "/industries" },
      { label: "Solutions", href: "/solutions" },
      { label: "Technology", href: "/technology" },
      { label: "Platform", href: "/platform" },
      { label: "Work", href: "/work" },
      { label: "Partnerships", href: "/partnerships" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company" },
      { label: "Careers", href: "/careers" },
      { label: "Resources", href: "/resources" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "Book a Meeting", href: "/request-demo" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-6 border-t border-[var(--glass-border)] bg-[var(--navy-deep)] text-slate-200">
      <Container className="py-11">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-sm font-bold">
                O
              </span>
              {siteConfig.name}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.tagline}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <BadgeCheck className="h-3.5 w-3.5" />
              {siteConfig.trust.dpiit}
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Official technology partners:{" "}
              {siteConfig.partners.map((p) => p.name).join(" · ")}
            </p>
          </div>

          {footerCols.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
          <p>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-white">{siteConfig.email}</a>
            {" · "}
            <a href={siteConfig.phoneHref} className="hover:text-white">{siteConfig.phone}</a>
            {" · "}
            <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
