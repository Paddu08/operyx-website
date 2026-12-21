import { notFound } from "next/navigation";
import { OfferingPage } from "@/components/shared/OfferingPage";
import { getSolution, solutions } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const item = getSolution(slug);
  if (!item) return {};
  return pageMetadata({ title: item.metaTitle, description: item.metaDescription, path: `/solutions/${slug}` });
}

export default async function Page({ params }: PageProps) {
  const item = getSolution((await params).slug);
  if (!item) notFound();
  return <OfferingPage item={item} group="solutions" />;
}
