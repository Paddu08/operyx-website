import Link from "next/link";
import { GlassCard } from "@/components/primitives/GlassCard";

export function LinkGrid({
  items,
  level: Heading = "h2",
}: {
  items: { href: string; title: string; desc: string }[];
  level?: "h2" | "h3";
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s) => (
        <li key={s.href}>
          <Link href={s.href} className="block h-full rounded-2xl">
            <GlassCard className="h-full">
              <Heading className="text-lg font-semibold">{s.title}</Heading>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </GlassCard>
          </Link>
        </li>
      ))}
    </ul>
  );
}
