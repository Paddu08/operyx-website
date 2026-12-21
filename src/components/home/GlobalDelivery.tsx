import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";

const hubs = [
  { id: "india", label: "India Delivery Center", x: 68, y: 52 },
  { id: "na", label: "North America", x: 22, y: 38 },
  { id: "eu", label: "Europe", x: 50, y: 32 },
  { id: "me", label: "Middle East", x: 58, y: 46 },
  { id: "apac", label: "APAC", x: 78, y: 58 },
];

export function GlobalDelivery() {
  return (
    <Section>
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
          Global delivery
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">
          India Delivery Center with worldwide support coverage
        </h2>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="relative mt-8 overflow-hidden rounded-3xl border border-[var(--glass-border)] bg-[var(--navy-deep)] p-6 text-slate-100 md:p-8">
          <svg viewBox="0 0 100 70" className="h-auto w-full" aria-hidden>
            <defs>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <ellipse
              cx="50"
              cy="35"
              rx="42"
              ry="24"
              fill="none"
              stroke="rgba(148,163,184,0.25)"
              strokeWidth="0.3"
            />
            <ellipse
              cx="50"
              cy="35"
              rx="28"
              ry="24"
              fill="none"
              stroke="rgba(148,163,184,0.18)"
              strokeWidth="0.3"
            />
            {hubs
              .filter((h) => h.id !== "india")
              .map((h) => (
                <line
                  key={h.id}
                  x1={hubs[0].x}
                  y1={hubs[0].y}
                  x2={h.x}
                  y2={h.y}
                  stroke="url(#lineGrad)"
                  strokeWidth="0.35"
                  className="origin-center animate-pulse"
                />
              ))}
            {hubs.map((h) => (
              <g key={h.id}>
                <circle
                  cx={h.x}
                  cy={h.y}
                  r={h.id === "india" ? 1.4 : 0.9}
                  fill={h.id === "india" ? "#34d399" : "#60a5fa"}
                />
                <text
                  x={h.x}
                  y={h.y - 2.2}
                  textAnchor="middle"
                  fontSize="2.2"
                  fill="#cbd5e1"
                >
                  {h.label}
                </text>
              </g>
            ))}
          </svg>
          <p className="mt-4 text-center text-sm text-slate-400">
            Delivery hub in India with support coverage across NA, EU, ME, and APAC.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
