import { notFound } from "next/navigation";
import { OfferingPage } from "@/components/shared/OfferingPage";
import { getService, services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const item = getService(slug);
  if (!item) return {};
  return pageMetadata({ title: item.metaTitle, description: item.metaDescription, path: `/services/${slug}` });
}

export default async function Page({ params }: PageProps) {
  const item = getService((await params).slug);
  if (!item) notFound();
  return <OfferingPage item={item} group="services" />;
}
