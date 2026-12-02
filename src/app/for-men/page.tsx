import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookButton } from "@/components/Buttons";
import { PageIntro } from "@/components/PageIntro";
import { menPicks, treatmentGroups } from "@/content/site";

export const metadata: Metadata = {
  title: "Treatments for men",
  description:
    "Straightforward facials and skin tightening for men in Annapolis.",
};

const all = treatmentGroups.flatMap((g) =>
  g.treatments.map((t) => ({ ...t, group: g })),
);
const picks = menPicks
  .map((name) => all.find((t) => t.name === name))
  .filter((t) => t !== undefined);

export default function ForMenPage() {
  return (
    <>
      <PageIntro title="For men">
        <p>
          Every treatment on our menu works for men. Tell us what bothers you,
          whether that is shine, razor irritation, or a softer jawline, and
          we&rsquo;ll keep it simple.
        </p>
      </PageIntro>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-6 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <section aria-labelledby="picks">
          <h2 id="picks" className="text-4xl">Where most men start</h2>
          <dl className="mt-8 divide-y divide-harbor/12 border-y border-harbor/12">
            {picks.map((t) => (
              <div key={t.name} className="py-6">
                <dt className="flex items-baseline justify-between gap-6">
                  <span className="font-display text-2xl">{t.name}</span>
                  <Link
                    href={`/treatments#${t.group.id}`}
                    className="shrink-0 text-sm text-glass-deep underline-offset-4 hover:underline"
                  >
                    {t.group.name}
                  </Link>
                </dt>
                <dd className="mt-2 text-harbor/80">{t.summary}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <BookButton />
          </div>
        </section>

        <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto">
          <Image
            src="/images/hero-waves.webp"
            alt="Sea-glass water folding onto pale sand, seen from above"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover object-bottom"
          />
        </div>
      </div>
    </>
  );
}
