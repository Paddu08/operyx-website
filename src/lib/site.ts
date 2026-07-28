export const siteConfig = {
  name: "Operyx AI",
  legalName: "Operyx AI",
  tagline: "Enterprise AI for Healthcare & Supply Chain",
  description:
    "Operyx AI builds production-grade AI platforms for healthcare and supply chain — secure, observable, and designed for enterprise outcomes.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://operyxai.com",
  phone: "+91 9087358340",
  phoneHref: "tel:+919087358340",
  email: "founders@operyxai.com",
  website: "https://operyxai.com",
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
    dpiit: "DPIIT Registered Startup",
  },
  partners: [
    { name: "Snowflake", role: "Technology Partner" },
    { name: "Databricks", role: "Technology Partner" },
  ],
} as const;

export const navLinks = [
  {
    label: "Solutions",
    children: [
      { label: "Healthcare AI", href: "/solutions/healthcare-ai" },
      { label: "Supply Chain AI", href: "/solutions/supply-chain-ai" },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "Platform", href: "/platform" },
  { label: "Resources", href: "/resources" },
  { label: "Company", href: "/company" },
  { label: "Contact", href: "/contact" },
] as const;
