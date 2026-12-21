import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { DemoBookingForm } from "@/components/forms/DemoBookingForm";

export const metadata = pageMetadata({
  title: "Book a Discovery Meeting",
  description:
    "Request an Operyx AI discovery meeting — choose date, time, timezone, and meeting type.",
  path: "/request-demo",
});

export default function RequestDemoPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a meeting"
        title="Book a discovery meeting"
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
