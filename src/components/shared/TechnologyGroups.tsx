import { technologyGroups } from "@/content/company";

export function TechnologyGroups() {
  return (
    <dl className="mt-8 divide-y divide-border border-y border-border">
      {technologyGroups.map((g) => (
        <div key={g.title} className="grid gap-3 py-5 md:grid-cols-[1fr_1.4fr]">
          <dt>
            <span className="font-semibold">{g.title}</span>
            <span className="mt-1 block text-sm text-muted-foreground">{g.desc}</span>
          </dt>
          <dd className="flex flex-wrap content-center gap-2">
            {g.items.map((t) => (
              <span key={t} className="rounded-full border border-border px-3 py-1.5 text-sm">{t}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
