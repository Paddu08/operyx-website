import type { Metadata } from "next";
import { siteConfig } from "./site";

export const absoluteUrl = (path: string) =>
  `${siteConfig.url.replace(/\/$/, "")}${path === "/" ? "/" : `${path.replace(/\/$/, "")}/`}`;

/** Unique title, description, canonical, Open Graph and social metadata for a page. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: { type, url, title: fullTitle, description, siteName: siteConfig.name, locale: "en_US" },
    twitter: { card: "summary", title: fullTitle, description },
  };
}
