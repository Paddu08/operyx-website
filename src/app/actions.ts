"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { contactSchema, demoSchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";
import { deliverSubmission } from "@/lib/email";

export type ActionResult = {
  ok: boolean;
  error?: string;
  issues?: Record<string, unknown>;
};

export async function submitContactAction(
  prevState: ActionResult | null,
  formData: FormData | Record<string, unknown>
): Promise<ActionResult> {
  try {
    const data =
      formData instanceof FormData
        ? Object.fromEntries(formData.entries())
        : formData;

    const reqHeaders = await headers();
    const ip =
      reqHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      reqHeaders.get("x-real-ip") ||
      "unknown";

    const limited = rateLimit(`contact:${ip}`);
    if (!limited.ok) {
      return { ok: false, error: "Too many requests. Please try again later." };
    }

    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const issueMessages = parsed.error.issues.map((i) => i.message).join(", ");
      return {
        ok: false,
        error: issueMessages || "Validation failed",
        issues: parsed.error.flatten(),
      };
    }

    const { name, email, phone, company, industry, message } = parsed.data;
    const text = [
      `Contact form submission`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Company: ${company}`,
      `Industry: ${industry}`,
      ``,
      message,
    ].join("\n");

    await deliverSubmission(
      "contact",
      `Contact: ${name} (${company})`,
      text,
      parsed.data
    );

    return { ok: true };
  } catch (err) {
    console.error("submitContactAction error:", err);
    return { ok: false, error: "Internal server error" };
  }
}

export async function submitDemoAction(
  prevState: ActionResult | null,
  formData: FormData | Record<string, unknown>
): Promise<ActionResult> {
  let redirectUrl: string | null = null;

  try {
    const data =
      formData instanceof FormData
        ? Object.fromEntries(formData.entries())
        : formData;

    const reqHeaders = await headers();
    const ip =
      reqHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      reqHeaders.get("x-real-ip") ||
      "unknown";

    const limited = rateLimit(`demo:${ip}`);
    if (!limited.ok) {
      return { ok: false, error: "Too many requests. Please try again later." };
    }

    const parsed = demoSchema.safeParse(data);
    if (!parsed.success) {
      const issueMessages = parsed.error.issues.map((i) => i.message).join(", ");
      return {
        ok: false,
        error: issueMessages || "Validation failed",
        issues: parsed.error.flatten(),
      };
    }

    const d = parsed.data;
    const text = [
      `Demo booking`,
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Phone: ${d.phone}`,
      `Company: ${d.company}`,
      `Industry: ${d.industry}`,
      `Type: ${d.meetingType}`,
      `When: ${d.date} ${d.time} (${d.timezone})`,
      `Requirements: ${d.requirements || "—"}`,
    ].join("\n");

    await deliverSubmission(
      "demo",
      `Demo: ${d.name} — ${d.date} ${d.time}`,
      text,
      d
    );

    const q = new URLSearchParams({
      name: String(d.name || ""),
      email: String(d.email || ""),
      company: String(d.company || ""),
      industry: String(d.industry || ""),
      meetingType: String(d.meetingType || ""),
      date: String(d.date || ""),
      time: String(d.time || ""),
      timezone: String(d.timezone || ""),
    });
    redirectUrl = `/request-demo/confirmation?${q.toString()}`;
  } catch (err) {
    console.error("submitDemoAction error:", err);
    return { ok: false, error: "Internal server error" };
  }

  if (redirectUrl) {
    redirect(redirectUrl);
  }

  return { ok: true };
}
