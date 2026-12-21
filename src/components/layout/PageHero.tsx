import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  className,
  cta,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  cta?: { href: string; label: string };
}) {
  return (
    <div className={cn("relative overflow-hidden hero-glow border-b border-[var(--glass-border)]", className)}>
      <Container className="py-12 md:py-16">
        {eyebrow && (
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
        {cta && (
          <div className="mt-6">
            <Button asChild>
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          </div>
        )}
      </Container>
    </div>
  );
}
