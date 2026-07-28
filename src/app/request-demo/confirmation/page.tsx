import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { ConfirmationDetails } from "./details";

export const metadata: Metadata = {
  title: "Demo Confirmed",
  robots: { index: false, follow: false },
};

export default function DemoConfirmationPage() {
  return (
    <>
      <PageHero
        eyebrow="Confirmation"
        title="Demo request received"
        description="We’ve logged your booking. Watch for a confirmation email from our team."
      />
      <Section>
        <Reveal>
          <Suspense fallback={<p className="text-center text-muted-foreground">Loading summary...</p>}>
            <ConfirmationDetails />
          </Suspense>
        </Reveal>
      </Section>
    </>
  );
}
