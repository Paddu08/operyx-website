import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { DemoBookingForm } from "@/components/forms/DemoBookingForm";

export const metadata: Metadata = {
  title: "Request Demo",
  description:
    "Book an Operyx AI demo — choose date, time, timezone, and meeting type.",
};

export default function RequestDemoPage() {
  return (
    <>
      <PageHero
        eyebrow="Request demo"
        title="See Operyx on your workflows"
        description="Pick a slot and tell us about your industry and requirements. We’ll confirm by email."
      />
      <Section>
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <DemoBookingForm />
          </div>
        </Reveal>
      </Section>
    </>
  );
}
