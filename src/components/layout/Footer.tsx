import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/primitives/Container";
import { BadgeCheck } from "lucide-react";

const footerCols = [
  {
    title: "Solutions",
    links: [
      { label: "Healthcare AI", href: "/solutions/healthcare-ai" },
      { label: "Supply Chain AI", href: "/solutions/supply-chain-ai" },
      { label: "Platform", href: "/platform" },
      { label: "Industries", href: "/industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company" },
      { label: "Careers", href: "/careers" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Resources", href: "/resources" },
      { label: "Blog", href: "/blog" },
      { label: "Request Demo", href: "/request-demo" },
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
              {siteConfig.tagline}. Secure, observable enterprise AI built for
              regulated healthcare and complex supply networks.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <BadgeCheck className="h-3.5 w-3.5" />
              {siteConfig.trust.dpiit}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Technology partners:{" "}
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

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>
            {siteConfig.email} · {siteConfig.phone}
          </p>
        </div>
      </Container>
    </footer>
  );
}
