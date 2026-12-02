import type { Metadata } from "next";
import Image from "next/image";
import { BookButton } from "@/components/Buttons";
import { PageIntro } from "@/components/PageIntro";
import { treatmentGroups } from "@/content/site";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "Facials, LED light therapy, and non-invasive skin tightening, grouped by what your skin needs.",
};

export default function TreatmentsPage() {
  return (
    <>
      <PageIntro title="Treatments">
        <p>
          Every treatment is non-invasive. Pricing depends on your skin and
          goals, so we confirm it with you when you book or at a consultation.
        </p>
        <nav aria-label="Treatment groups" className="mt-8 flex flex-wrap gap-2">
          {treatmentGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="rounded-full border border-harbor/20 px-4 py-1.5 text-[0.95rem] text-harbor hover:border-harbor"
            >
              {g.name}
            </a>
          ))}
        </nav>
      </PageIntro>

      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        {treatmentGroups.map((group) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-title`}
            className="grid scroll-mt-8 gap-10 border-b border-harbor/12 py-16 last:border-b-0 md:grid-cols-[0.8fr_1.2fr] md:gap-16"
          >
            <div>
              <h2 id={`${group.id}-title`} className="text-4xl sm:text-5xl">
                {group.name}
              </h2>
              <p className="mt-3 text-tide">{group.forWhom}</p>
              <div className="relative mt-8 aspect-[4/3] overflow-hidden">
                <Image
                  src={group.image.src}
                  alt={group.image.alt}
                  fill
                  sizes="(min-width: 768px) 35vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <dl className="divide-y divide-harbor/12 self-start">
              {group.treatments.map((t) => (
                <div key={t.name} className="py-6 first:pt-0">
                  <dt className="flex items-baseline justify-between gap-6">
                    <span className="font-display text-2xl">{t.name}</span>
                    {t.price && (
                      <span className="shrink-0 text-tide">{t.price}</span>
                    )}
                  </dt>
                  <dd className="mt-2 max-w-prose text-harbor/80">{t.summary}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        <div className="mt-8 flex flex-col items-start gap-5 bg-mist p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <p className="font-display text-2xl sm:text-3xl">
            Not sure where to start? Book a consultation.
          </p>
          <BookButton label="Book a consultation" />
        </div>
      </div>
    </>
  );
}
