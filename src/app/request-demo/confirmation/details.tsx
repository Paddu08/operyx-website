"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Button } from "@/components/ui/button";

export function ConfirmationDetails() {
  const sp = useSearchParams();
  const rows = [
    ["Name", sp.get("name") ?? ""],
    ["Email", sp.get("email") ?? ""],
    ["Company", sp.get("company") ?? ""],
    ["Industry", sp.get("industry") ?? ""],
    ["Meeting", sp.get("meetingType") ?? ""],
    ["Date", sp.get("date") ?? ""],
    ["Time", sp.get("time") ?? ""],
    ["Timezone", sp.get("timezone") ?? ""],
  ].filter(([, v]) => Boolean(v));

  return (
    <GlassCard className="mx-auto max-w-xl" hover={false}>
      <h2 className="text-lg font-semibold">Summary</h2>
      {rows.length > 0 ? (
        <ul className="mt-4 space-y-3 text-sm">
          {rows.map(([label, value]) => (
            <li
              key={label}
              className="flex justify-between gap-4 border-b border-[var(--glass-border)] pb-2"
            >
              <span className="text-muted-foreground">{label}</span>
              <span className="text-right font-medium">{value}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">
          Your request was submitted successfully.
        </p>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">Back home</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
    </GlassCard>
  );
}
