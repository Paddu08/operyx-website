import Link from "next/link";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/ui/button";

export function HomeCTA() {
  return (
    <Section>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-[#101B35] p-8 text-white md:p-11">
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-semibold md:text-4xl">
              Have an AI initiative in mind?
            </h2>
            <p className="mt-3 text-white/85">
              Let&apos;s understand your requirements and explore how a customized AI
              solution can create measurable business value.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-white text-[#101B35] hover:bg-white/90"
              >
                <Link href="/contact">Start a Conversation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white/10"
              >
                <Link href="/partnerships">Become a Technology Partner</Link>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
