import type { Metadata } from "next";
import Link from "next/link";
import { Badge, ButtonLink } from "@/components/Buttons";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { formatPrice, packages } from "@/content/site";

export const metadata: Metadata = {
  title: "Packages and Affirm financing",
  description: "Treatment packages from $850 to $10,500. Pay over time with Affirm.",
};

const steps = [
  "Choose a package and select Pay with Affirm.",
  "Fill in a few details. Affirm shows your monthly options before you agree to anything.",
  "Pick the plan that suits you, then book your first visit with us.",
];

export default function PackagesPage() {
  return (
    <>
      <PageIntro title="Packages">
        <p>
          A package is a course of treatments at one price. We build it with you at
          consultation, so it fits your skin and your calendar.
        </p>
      </PageIntro>

      <Container className="grid gap-3 pb-24 sm:pb-32 lg:grid-cols-[1.3fr_0.7fr]">
        <Reveal>
          <section aria-labelledby="price-list" className="rounded-[26px] bg-foam px-6 py-4 sm:px-10 sm:py-6">
            <h2 id="price-list" className="sr-only">
              Package prices
            </h2>
            <ul className="divide-y divide-hairline">
              {packages.map((p) => (
                <li key={p.name} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-6 sm:grid-cols-[1fr_auto_auto]">
                  <div>
                    <span className="font-display text-h3">{p.name}</span>
                    <p className="text-small text-tide">A course of treatments. Affirm financing available.</p>
                  </div>
                  <span className="text-right font-medium tabular-nums">{formatPrice(p.price)}</span>
                  <ButtonLink href={p.affirmUrl} external variant="outline" className="col-span-2 h-10 sm:col-span-1">
                    Pay with Affirm<span className="sr-only"> for the {p.name} package</span>
                  </ButtonLink>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal delay={0.08} className="self-start">
          <aside aria-labelledby="affirm-title" className="rounded-[26px] bg-sand p-8 sm:p-10">
            <Badge>Pay over time</Badge>
            <h2 id="affirm-title" className="mt-5 text-h2">
              How paying with Affirm works
            </h2>
            <ol className="mt-6 space-y-5">
              {steps.map((step, i) => (
                <li key={step} className="grid grid-cols-[1.75rem_1fr] gap-3">
                  <span className="font-display text-h3 leading-none">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-small">
              Payment options depend on your purchase amount and require a credit check by
              Affirm. Not everyone is approved.
            </p>
            <p className="mt-6 text-small">
              Want to know what a package includes?{" "}
              <Link href="/contact" className="underline underline-offset-3">
                Ask us
              </Link>{" "}
              and we&rsquo;ll walk you through it.
            </p>
          </aside>
        </Reveal>
      </Container>
    </>
  );
}
