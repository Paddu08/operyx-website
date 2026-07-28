"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-xl border border-[var(--glass-border)] bg-[var(--glass)] px-3 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

const industries = [
  "Healthcare",
  "Life Sciences & Pharma",
  "Logistics & 3PL",
  "Manufacturing",
  "Retail Distribution",
  "Enterprise Supply Network",
  "Other",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Submission failed");
      }
      setStatus("success");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <h3 className="text-xl font-semibold">Message received</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks for reaching out. Our team will respond shortly.
        </p>
        <Button className="mt-6" variant="secondary" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="glass space-y-4 rounded-2xl p-6 md:p-8">
      <div>
        <h2 className="text-lg font-semibold">Send a message</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Tell us about your use case — we typically respond within one business day.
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
      </div>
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
        <span className="mb-1.5 block text-muted-foreground">Message</span>
        <textarea
          className={cn(field, "min-h-[120px] resize-y")}
          name="message"
          required
          minLength={10}
          placeholder="What workflow or challenge should we discuss?"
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
        {status === "loading" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
