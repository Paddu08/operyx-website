"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { rememberAttribution, track } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CONSENT_KEY = "operyx-analytics-consent";

function loadGa(id: string) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // GA4 requires the arguments object itself.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { send_page_view: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);
}

/** GA4 with consent. Does nothing until NEXT_PUBLIC_GA_ID is set. */
export function Analytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<string | null>("unknown");

  useEffect(() => {
    rememberAttribution();
    try {
      setConsent(localStorage.getItem(CONSENT_KEY));
    } catch {
      setConsent("declined");
    }
  }, []);

  useEffect(() => {
    if (!GA_ID || consent !== "accepted") return;
    loadGa(GA_ID);
    track("page_view", { page_path: pathname });
    if (/^\/services\/./.test(pathname)) track("service_page_view", { page_path: pathname });
    if (/^\/industries\/./.test(pathname)) track("industry_page_view", { page_path: pathname });
    if (/^\/case-studies\/./.test(pathname)) track("case_study_view", { page_path: pathname });
  }, [pathname, consent]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link) return;
      const page_path = location.pathname;
      if (link.protocol === "mailto:") track("email_click", { page_path });
      else if (link.protocol === "tel:") track("phone_click", { page_path });
      else if (link.pathname.replace(/\/$/, "") === "/contact") track("discovery_cta_click", { page_path });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID || consent !== null) return null;

  function choose(value: "accepted" | "declined") {
    localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);
  }

  return (
    <section
      aria-label="Analytics consent"
      className="fixed inset-x-4 bottom-4 z-50 rounded-2xl border border-border bg-[var(--card-solid)] p-5 shadow-lg sm:left-auto sm:max-w-md"
    >
      <p className="text-sm">
        We would like to use analytics cookies to see which pages are useful.{" "}
        <Link href="/privacy" className="text-primary underline">Privacy policy</Link>
      </p>
      <div className="mt-4 flex gap-3">
        <Button onClick={() => choose("accepted")}>Accept</Button>
        <Button variant="outline" onClick={() => choose("declined")}>Decline</Button>
      </div>
    </section>
  );
}
