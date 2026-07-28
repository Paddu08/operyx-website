"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-xl border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

const times = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
];

const timezones = [
  "Asia/Kolkata",
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Singapore",
  "Asia/Dubai",
];

const industries = [
  "Healthcare",
  "Life Sciences & Pharma",
  "Logistics & 3PL",
  "Manufacturing",
  "Retail Distribution",
  "Enterprise Supply Network",
  "Other",
];

export function DemoBookingForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");
  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Booking failed");
      }
      const q = new URLSearchParams({
        name: String(payload.name || ""),
        email: String(payload.email || ""),
        company: String(payload.company || ""),
        industry: String(payload.industry || ""),
        meetingType: String(payload.meetingType || ""),
        date: String(payload.date || ""),
        time: String(payload.time || ""),
        timezone: String(payload.timezone || ""),
      });
      router.push(`/request-demo/confirmation?${q.toString()}`);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <form onSubmit={onSubmit} className="glass space-y-4 rounded-2xl p-6 md:p-8">
      <div>
        <h2 className="text-lg font-semibold">Book your demo</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose a slot and share context — we&apos;ll confirm by email with a calendar invite.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted-foreground">Name</span>
          <input className={field} name="name" required minLength={2} autoComplete="name" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted-foreground">Email</span>
          <input className={field} name="email" type="email" required autoComplete="email" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted-foreground">Phone</span>
          <input className={field} name="phone" required autoComplete="tel" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted-foreground">Company</span>
          <input className={field} name="company" required autoComplete="organization" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted-foreground">Industry</span>
          <select className={field} name="industry" required defaultValue="">
            <option value="" disabled>
              Select industry
            </option>
            {industries.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted-foreground">Meeting type</span>
          <select className={field} name="meetingType" required defaultValue="Online">
            <option value="Online">Online</option>
            <option value="Onsite">Onsite</option>
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted-foreground">Date</span>
          <input className={field} name="date" type="date" required min={minDate} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted-foreground">Time</span>
          <select className={field} name="time" required defaultValue="10:00">
            {times.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block text-muted-foreground">Timezone</span>
        <select className={field} name="timezone" required defaultValue="Asia/Kolkata">
          {timezones.map((z) => (
            <option key={z} value={z}>
              {z}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-muted-foreground">Requirements</span>
        <textarea
          className={cn(field, "min-h-[100px] resize-y")}
          name="requirements"
          placeholder="Workflows, integrations, or questions for the session"
        />
      </label>
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden
      />
      {status === "error" && <p className="text-sm text-red-400">{error}</p>}
      <Button type="submit" disabled={status === "loading"} className="w-full sm:w-auto">
        {status === "loading" ? "Booking…" : "Confirm demo request"}
      </Button>
    </form>
  );
}
