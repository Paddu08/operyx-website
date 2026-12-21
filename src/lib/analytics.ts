type Params = Record<string, string>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends an event only after consent has loaded GA4. Never pass form contents or personal data. */
export function track(event: string, params: Params = {}) {
  window.gtag?.("event", event, params);
}

const KEY = "operyx-attribution";
const UTM = ["utm_source", "utm_medium", "utm_campaign"];

/** Remembers where the visit started, for this tab only. Sent with an enquiry. */
export function rememberAttribution() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const query = new URLSearchParams(location.search);
    const data: Params = { landing_page: location.pathname };
    if (document.referrer) data.source = new URL(document.referrer).hostname;
    for (const k of UTM) {
      const v = query.get(k);
      if (v) data[k] = v.slice(0, 100);
    }
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Storage can be blocked. Attribution is optional.
  }
}

export function getAttribution(): Params {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}
