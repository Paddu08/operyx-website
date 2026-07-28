"use client";

import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { MetricCounter } from "@/components/primitives/MetricCounter";

const stats = [
  { value: 99.9, suffix: "%", label: "Platform availability target", decimals: 1 },
  { value: 40, suffix: "%", label: "Avg. documentation latency reduction*", decimals: 0 },
  { value: 25, suffix: "%", label: "Expedite spend reduction*", decimals: 0 },
  { value: 5, suffix: "+", label: "Global support regions", decimals: 0 },
];

export function StatsBand() {
  return (
    <Section className="py-10 md:py-12">
      <Reveal>
        <div className="glass grid gap-5 rounded-3xl p-6 sm:grid-cols-2 sm:p-7 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center sm:text-left">
              <div className="text-3xl font-semibold text-gradient md:text-4xl">
                <MetricCounter
                  value={s.value}
                  suffix={s.suffix}
                  decimals={s.decimals}
                />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          *Illustrative / demo values from anonymous case study profiles.
        </p>
      </Reveal>
    </Section>
  );
}
