"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { submitForm } from "@/lib/submit";

type Kind = "project" | "partnership" | "general";

const field =
  "w-full rounded-xl border border-[#7b879b] bg-background px-3 py-3 text-base text-foreground aria-[invalid=true]:border-red-600";

const categories = ["Custom AI", "Agentic AI", "Voice AI", "Workflow Automation", "Healthcare AI", "Data Engineering", "Cloud Modernisation", "Supply Chain AI", "Other"];
const partnerTypes = ["White-label AI development", "Implementation partnership", "Specialist capacity", "Other"];
const budgets = ["Under US$10,000", "US$10,000 to 25,000", "US$25,000 to 100,000", "Over US$100,000", "Not decided"];
const timelines = ["Within 1 month", "1 to 3 months", "3 to 6 months", "More than 6 months", "Exploring options"];

const copy: Record<Kind, { title: string; message: string; subject: string }> = {
  project: { title: "Discuss your AI project", message: "Project description or business challenge", subject: "New project enquiry" },
  partnership: { title: "Partner enquiry", message: "How would you like to work together?", subject: "New partnership enquiry" },
  general: { title: "Contact us", message: "Message", subject: "New general enquiry" },
};

/** Project, partnership and general enquiries. Pass `kind` to fix the type. */
export function ContactForm({ kind: fixedKind }: { kind?: Kind }) {
  const router = useRouter();
  const started = useRef(false);
  const [kind, setKind] = useState<Kind>(fixedKind ?? "project");
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  function onFocus() {
    if (started.current) return;
    started.current = true;
    track("contact_form_start", { form_type: kind });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const { botcheck, ...values } = Object.fromEntries(new FormData(form));
    setPending(true);
    setFormError("");
    try {
      const { enquirySchema } = await import("@/lib/enquiry");
      const parsed = enquirySchema.safeParse({ ...values, kind });
      if (!parsed.success) {
        const next: Record<string, string> = {};
        for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
        setErrors(next);
        form.querySelector<HTMLElement>(Object.keys(next).map((n) => `[name="${n}"]`).join(","))?.focus();
        return;
      }
      setErrors({});
      await submitForm(`${copy[kind].subject} - Operyx AI`, { ...parsed.data, ...(botcheck ? { botcheck: true } : {}) });
      track(kind === "partnership" ? "partnership_form_submit" : "contact_form_submit", { form_type: kind });
      router.push("/thank-you");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  const aria = (name: string) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: string) =>
    errors[name] ? <span id={`${name}-error`} className="mt-1 block text-sm text-red-700 dark:text-red-300">{errors[name]}</span> : null;
  const text = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block text-sm font-medium">
      <span className="mb-1.5 block">{label}</span>
      <input className={field} name={name} {...aria(name)} {...props} />
      {error(name)}
    </label>
  );
  const select = (name: string, label: string, options: string[]) => (
    <label className="block text-sm font-medium">
      <span className="mb-1.5 block">{label}</span>
      <select className={field} name={name} defaultValue="">
        <option value="">Select an option</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );

  return (
    <form onSubmit={onSubmit} onFocus={onFocus} noValidate className="glass space-y-5 rounded-2xl p-6 md:p-8">
      <div>
        <h2 className="text-xl font-semibold">{copy[kind].title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Fields marked * are required. Do not include patient or other sensitive personal information.
        </p>
      </div>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
      {!fixedKind && (
        <label className="block text-sm font-medium">
          <span className="mb-1.5 block">Enquiry type</span>
          <select className={field} value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
            <option value="project">Project enquiry</option>
            <option value="partnership">Technology partnership</option>
            <option value="general">General contact</option>
          </select>
        </label>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        {text("name", "Full name *", { autoComplete: "name", required: true })}
        {text("email", "Business email *", { type: "email", autoComplete: "email", required: true })}
        {text("company", "Company name", { autoComplete: "organization" })}
        {text("country", "Country", { autoComplete: "country-name" })}
        {text("phone", "Phone", { type: "tel", autoComplete: "tel" })}
        {kind === "project" && select("category", "Project category", categories)}
        {kind === "partnership" && select("category", "Partnership type", partnerTypes)}
        {kind === "project" && select("budget", "Budget range (optional)", budgets)}
        {kind === "project" && select("timeline", "Expected timeline", timelines)}
      </div>
      <label className="block text-sm font-medium">
        <span className="mb-1.5 block">{copy[kind].message} *</span>
        <textarea className={`${field} min-h-[140px] resize-y`} name="message" required maxLength={4000} {...aria("message")} />
        {error("message")}
      </label>
      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" value="yes" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#2457E6]" {...aria("consent")} />
          <span>
            I agree that Operyx AI may use these details to respond to my enquiry, as described in the{" "}
            <Link href="/privacy" className="text-primary underline">privacy policy</Link>. *
          </span>
        </label>
        {error("consent")}
      </div>
      {formError && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{formError}</p>}
      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
}
