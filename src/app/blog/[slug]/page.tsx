import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/ui/button";
import { blogPosts, getBlogPost } from "@/content/blog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Blog" };

  return {
    title: post.title,
    description: post.excerpt,
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={post.title}
        description={post.excerpt}
      />

      <Section className="py-8 md:py-12">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>·</span>
            <span>{post.readingTime} read</span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-2.5 py-1 text-xs text-cyan"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section className="py-0 md:py-4">
        <article className="mx-auto max-w-3xl">
          {post.body.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </article>
      </Section>

      <Section className="py-10 md:py-14">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Button asChild variant="outline">
              <Link href="/blog">← All posts</Link>
            </Button>
            <Button asChild>
              <Link href="/request-demo">Request a demo</Link>
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
