import { Resend } from "resend";
import { promises as fs } from "fs";
import path from "path";
import { siteConfig } from "./site";

async function persistLocal(kind: string, payload: unknown) {
  try {
    const dir = path.join(process.cwd(), ".data");
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, `${kind}-submissions.jsonl`);
    await fs.appendFile(
      file,
      `${JSON.stringify({ at: new Date().toISOString(), payload })}\n`,
      "utf8",
    );
  } catch (err) {
    console.warn("Local submission persistence warning (e.g. read-only filesystem):", err);
  }
}

export async function deliverSubmission(
  kind: "contact" | "demo",
  subject: string,
  body: string,
  payload: Record<string, unknown>,
) {
  await persistLocal(kind, payload);

  const web3FormsKey =
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
    process.env.WEB3FORMS_ACCESS_KEY;
  const apiKey = process.env.RESEND_API_KEY;

  const dispatchExternal = async () => {
    let delivered = false;
    let errorMessage = "";

    // 1. Deliver via Web3Forms if configured
    if (web3FormsKey) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);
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
            email: (payload.email as string) || "",
            ...payload,
            message: body,
          }),
          signal: controller.signal,
        });

        const result = await res.json();
        if (result.success) {
          delivered = true;
        } else {
          errorMessage = result.message || "Failed to submit form via Web3Forms.";
          console.warn("Web3Forms submission returned success=false:", errorMessage);
        }
      } catch (err) {
        console.warn("Web3Forms delivery skipped or timed out:", err instanceof Error ? err.message : err);
      } finally {
        clearTimeout(timeoutId);
      }
    }

    // 2. Deliver via Resend if RESEND_API_KEY is configured
    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        const from =
          process.env.RESEND_FROM_EMAIL ?? "Operyx AI <onboarding@resend.dev>";
        const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;

        const resendPromise = resend.emails.send({
          from,
          to,
          subject,
          text: body,
        });
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Resend request timed out after 5s")), 5000)
        );

        await Promise.race([resendPromise, timeoutPromise]);
        delivered = true;
      } catch (err) {
        console.warn("Resend email delivery skipped or timed out:", err instanceof Error ? err.message : err);
      }
    }

    return { delivered, errorMessage };
  };

  try {
    const { delivered, errorMessage } = await dispatchExternal();
    return { emailed: delivered, error: errorMessage };
  } catch (err) {
    console.warn("External delivery error:", err instanceof Error ? err.message : err);
    return { emailed: false };
  }
}
