import Link from "next/link";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/ui/button";

export function HomeCTA() {
  return (
    <Section>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-8 text-white md:p-11">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_45%)]" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-semibold md:text-4xl">
              Ready to see Operyx on your workflows?
            </h2>
            <p className="mt-3 text-white/85">
              Book a demo with our team or reach out for a tailored architecture
              conversation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-white text-navy hover:bg-white/90"
              >
                <Link href="/request-demo">Request Demo</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white/10"
              >
                <Link href="/contact">Contact us</Link>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
