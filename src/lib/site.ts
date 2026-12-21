import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";

export const siteConfig = {
  name: "Operyx AI",
  legalName: "Operyx AI Solutions Pvt Ltd",
  tagline: "Your Business. Your Challenges. Our AI Engineering.",
  description:
    "Operyx AI designs and builds custom AI agents, Voice AI, intelligent automation, healthcare AI and enterprise data engineering solutions for global businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://operyxai.com",
  phone: "+91 9087358340",
  phoneHref: "tel:+919087358340",
  email: "founders@operyxai.com",
  website: "https://operyxai.com",
  linkedin: "https://www.linkedin.com/company/operyx-ai/",
  address: {
    lines: [
      "Registered Office",
      "Chromepet / Tambaram, Chennai",
      "Tamil Nadu, India",
    ],
    full: "Chromepet / Tambaram, Chennai, Tamil Nadu, India",
    mapsEmbed:
      "https://maps.google.com/maps?q=Chromepet%2C%20Chennai%2C%20Tamil%20Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed",
    mapsDirections:
      "https://www.google.com/maps/dir/?api=1&destination=Chromepet%2C%20Chennai%2C%20Tamil%20Nadu",
  },
  trust: {
    dpiit: "DPIIT-registered startup",
  },
  partners: [
    { name: "Snowflake", role: "Official technology partner" },
    { name: "Databricks", role: "Official technology partner" },
  ],
} as const;

export const navLinks = [
  { label: "Services", children: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })) },
  { label: "Industries", children: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })) },
  {
    label: "Solutions",
    children: [
      ...solutions.map((s) => ({ label: s.name, href: `/solutions/${s.slug}` })),
      { label: "Supply Chain Intelligence", href: "/solutions/supply-chain-ai" },
      { label: "Healthcare AI", href: "/solutions/healthcare-ai" },
    ],
  },
  { label: "Technology", href: "/technology" },
  { label: "Work", href: "/work" },
  { label: "Partnerships", href: "/partnerships" },
  {
    label: "Company",
    children: [
      { label: "About", href: "/company" },
      { label: "Careers", href: "/careers" },
      { label: "Resources", href: "/resources" },
      { label: "Blog", href: "/blog" },
    ],
  },
  { label: "Contact", href: "/contact" },
];
