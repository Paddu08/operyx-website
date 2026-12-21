import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { GlassCard } from "@/components/primitives/GlassCard";

function MockPanel({
  title,
  rows,
  accent,
}: {
  title: string;
  rows: { label: string; value: string }[];
  accent: string;
}) {
  return (
    <GlassCard className="overflow-hidden p-0" hover={false}>
      <div className={`h-1.5 bg-gradient-to-r ${accent}`} />
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold">{title}</h3>
          <span className="rounded-full bg-emerald/15 px-2 py-0.5 text-[10px] font-medium text-primary">
            LIVE
          </span>
        </div>
        <div className="space-y-3">
          {rows.map((r) => (
            <div
              key={r.label}
              className="flex items-center justify-between rounded-xl border border-[var(--glass-border)] bg-background/40 px-3 py-2 text-xs"
            >
              <span className="text-muted-foreground">{r.label}</span>
              <span className="font-medium">{r.value}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[40, 70, 55].map((h, i) => (
            <div
              key={i}
              className="rounded-md bg-[var(--glass)]"
              style={{ height: `${h}px` }}
            >
              <div
                className={`mt-auto h-full rounded-md bg-gradient-to-t ${accent} opacity-70`}
                style={{ height: `${h * 0.7}px`, marginTop: `${h * 0.3}px` }}
              />
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}

export function ProductMockups() {
  return (
    <Section>
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
          Product screens
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">
          Premium dashboards, designed—not screenshots of vendors.
        </h2>
      </Reveal>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Reveal>
          <MockPanel
            title="Healthcare Ops"
            accent="from-blue-500 to-cyan-400"
            rows={[
              { label: "Open documentation queues", value: "128" },
              { label: "Avg. review time", value: "4.2m" },
              { label: "Pathway adherence", value: "91%" },
            ]}
          />
        </Reveal>
        <Reveal delay={0.05}>
          <MockPanel
            title="Clinical Documentation"
            accent="from-cyan-400 to-emerald-400"
            rows={[
              { label: "Drafts awaiting HITL", value: "36" },
              { label: "Specialty templates", value: "24" },
              { label: "Completeness score", value: "96%" },
            ]}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <MockPanel
            title="Supply Control Tower"
            accent="from-emerald-400 to-blue-500"
            rows={[
              { label: "At-risk shipments", value: "17" },
              { label: "Fill rate (7d)", value: "97.4%" },
              { label: "Exception MTTR", value: "2.1h" },
            ]}
          />
        </Reveal>
      </div>
    </Section>
  );
}
