"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { submitForm } from "@/lib/submit";
import { cn } from "@/lib/utils";
import Link from "next/link";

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
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setError(null);

    const { botcheck, ...values } = Object.fromEntries(new FormData(e.currentTarget));

    try {
      await submitForm("New meeting request - Operyx AI", { ...values, ...(botcheck ? { botcheck: true } : {}) });
      track("meeting_booking");
      router.push("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass space-y-4 rounded-2xl p-6 md:p-8"
    >
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

      <div>
        <h2 className="text-lg font-semibold">Request a meeting</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose a preferred time and we will reply by email to confirm. Do not include patient or other sensitive personal information.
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
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="consent" value="yes" required className="mt-0.5 h-5 w-5 shrink-0" />
        <span>
          I agree that Operyx AI may use these details to respond, as described in the{" "}
          <Link href="/privacy" className="text-primary underline">privacy policy</Link>.
        </span>
      </label>
      {error && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{error}</p>}
      <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
        {isPending ? "Sending…" : "Request meeting"}
      </Button>
    </form>
  );
}

