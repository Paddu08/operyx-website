import { getAttribution } from "./analytics";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "https://api.web3forms.com/submit";

/** Web3Forms access keys are public identifiers that only allow sending to the registered inbox. */
const ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "517db2fe-cd09-4671-8902-2ce048a8eb88";

/** Sends a form. Throws with a message that can be shown to the visitor. */
export async function submitForm(subject: string, fields: Record<string, unknown>) {
  let result: { success?: boolean };
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject,
        from_name: "Operyx AI Website",
        ...fields,
        ...getAttribution(),
      }),
    });
    result = await res.json();
  } catch {
    throw new Error("We could not send your message. Check your connection and try again.");
  }
  if (!result.success) {
    throw new Error("We could not send your message. Try again, or email founders@operyxai.com.");
  }
}
