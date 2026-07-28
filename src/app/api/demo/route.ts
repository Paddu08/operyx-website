import { NextRequest, NextResponse } from "next/server";
import { demoSchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";
import { deliverSubmission } from "@/lib/email";

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  const limited = rateLimit(`demo:${ip}`);
  if (!limited.ok) {
    return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const parsed = demoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", issues: parsed.error.flatten() },
      { status: 400 },
    );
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
    d,
  );

  return NextResponse.json({ ok: true });
}
