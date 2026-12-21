import Link from "next/link";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden hero-glow">
      <Container className="py-16 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          {siteConfig.name} is still here — let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>
        <p className="mt-10 text-xs text-muted-foreground">
          {siteConfig.email} · {siteConfig.phone}
        </p>
      </Container>
    </div>
  );
}
