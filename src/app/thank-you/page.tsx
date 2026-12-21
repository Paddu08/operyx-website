import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <PageHero
      eyebrow="Enquiry received"
      title="Thank you for contacting Operyx AI"
      description="Your message has been sent to our team. We will review it and reply to the email address you provided."
      cta={{ href: "/services", label: "Explore Our Services" }}
    />
  );
}
