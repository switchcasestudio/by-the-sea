import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { formatPrice, packages } from "@/content/site";

export const metadata: Metadata = {
  title: "Packages and Affirm financing",
  description:
    "Treatment packages from $850 to $10,500. Pay over time with Affirm.",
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
          A package is a course of treatments at one price. We build it with
          you at consultation, so it fits your skin and your calendar.
        </p>
      </PageIntro>

      <div className="mx-auto grid max-w-6xl gap-16 px-5 pb-24 pt-6 sm:px-8 lg:grid-cols-[1.25fr_0.75fr]">
        <section aria-labelledby="price-list">
          <h2 id="price-list" className="sr-only">Package prices</h2>
          <ul className="divide-y divide-harbor/12 border-y border-harbor/12">
            {packages.map((p) => (
              <li
                key={p.name}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 py-6"
              >
                <span className="font-display text-3xl">{p.name}</span>
                <span className="flex items-baseline gap-6">
                  <span className="text-xl tabular-nums">{formatPrice(p.price)}</span>
                  <a
                    href={p.affirmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-harbor px-5 py-2 text-[0.95rem] font-medium text-foam hover:bg-glass-deep"
                  >
                    Pay with Affirm
                    <span className="sr-only"> for the {p.name} package (opens in a new tab)</span>
                  </a>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-tide">
            Want to know what a package includes?{" "}
            <Link href="/contact" className="text-harbor underline underline-offset-4">
              Ask us
            </Link>{" "}
            and we&rsquo;ll walk you through it.
          </p>
        </section>

        <aside aria-labelledby="affirm-title" className="self-start bg-mist p-8">
          <h2 id="affirm-title" className="text-3xl">How paying with Affirm works</h2>
          <ol className="mt-6 space-y-5">
            {steps.map((step, i) => (
              <li key={step} className="grid grid-cols-[1.75rem_1fr] gap-3">
                <span className="font-display text-2xl leading-none text-glass-deep">
                  {i + 1}
                </span>
                <span className="text-harbor/85">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-tide">
            Payment options depend on your purchase amount and require a
            credit check by Affirm. Not everyone is approved.
          </p>
        </aside>
      </div>
    </>
  );
}
