import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Reveal } from "@/components/primitives/Reveal";
import { blogPosts } from "@/content/blog";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Perspectives on production-grade enterprise AI for healthcare and supply chain from the Operyx AI team.",
  path: "/blog",
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Production AI, explained"
        description="Notes on governance, human-in-the-loop design, and decisioning for healthcare and supply chain operators."
      />
      <Section>
        <div className="space-y-4">
          {sorted.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.04}>
              <Link href={`/blog/${post.slug}`} className="block">
                <GlassCard>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span>·</span>
                    <span>{post.readingTime} read</span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold">{post.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-2.5 py-1 text-xs text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
