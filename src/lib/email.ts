import { Resend } from "resend";
import { promises as fs } from "fs";
import path from "path";
import { siteConfig } from "./site";

async function persistLocal(kind: string, payload: unknown) {
  const dir = path.join(process.cwd(), ".data");
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, `${kind}-submissions.jsonl`);
  await fs.appendFile(
    file,
    `${JSON.stringify({ at: new Date().toISOString(), payload })}\n`,
    "utf8",
  );
}

export async function deliverSubmission(
  kind: "contact" | "demo",
  subject: string,
  body: string,
  payload: Record<string, unknown>,
) {
  await persistLocal(kind, payload);

  let delivered = false;

  // 1. Deliver via Web3Forms if WEB3FORMS_ACCESS_KEY is configured
  const web3FormsKey =
    process.env.WEB3FORMS_ACCESS_KEY ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  if (web3FormsKey) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject,
          from_name: (payload.name as string) || "Operyx AI Website Visitor",
          email: payload.email as string,
          message: body,
          ...payload,
        }),
      });

      if (res.ok) {
        delivered = true;
      }
    } catch (err) {
      console.error("Web3Forms submission failed:", err);
    }
  }

  // 2. Deliver via Resend if RESEND_API_KEY is configured
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      const resend = new Resend(apiKey);
      const from =
        process.env.RESEND_FROM_EMAIL ?? "Operyx AI <onboarding@resend.dev>";
      const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;

      await resend.emails.send({
        from,
        to,
        subject,
        text: body,
      });
      delivered = true;
    } catch (err) {
      console.error("Resend email delivery failed:", err);
    }
  }

  return { emailed: delivered };
}
