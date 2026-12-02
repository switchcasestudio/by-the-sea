import type { Metadata } from "next";
import Image from "next/image";
import { BookButton } from "@/components/Buttons";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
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
          Every treatment is non-invasive. Pricing depends on your skin and goals, so we
          confirm it with you when you book or at a consultation.
        </p>
        <nav aria-label="Treatment groups" className="mt-8 flex flex-wrap gap-2">
          {treatmentGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="flex h-[38px] items-center rounded-full bg-foam px-4 text-small text-harbor transition-colors hover:bg-hairline/60"
            >
              {g.name}
            </a>
          ))}
        </nav>
      </PageIntro>

      <Container className="flex flex-col gap-3 pb-24 sm:pb-32">
        {treatmentGroups.map((group) => (
          <Reveal key={group.id}>
            <section
              id={group.id}
              aria-labelledby={`${group.id}-title`}
              className="grid scroll-mt-24 gap-8 rounded-[26px] bg-foam p-[7px] md:grid-cols-[0.85fr_1.15fr]"
            >
              <div className="relative min-h-64 overflow-hidden rounded-[19px] bg-sand">
                <Image
                  src={group.image.src}
                  alt={group.image.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-[7px] bottom-[7px] rounded-[15px] bg-foam px-5 py-4">
                  <h2 id={`${group.id}-title`} className="text-h2">
                    {group.name}
                  </h2>
                  <p className="mt-1 text-small text-tide">{group.forWhom}</p>
                </div>
              </div>
              <dl className="divide-y divide-hairline self-center px-5 pb-6 md:px-6 md:py-6">
                {group.treatments.map((t) => (
                  <div key={t.name} className="py-6 first:pt-0 last:pb-0">
                    <dt className="flex items-baseline justify-between gap-6">
                      <span className="font-display text-h3">{t.name}</span>
                      {t.price && <span className="shrink-0 font-medium">{t.price}</span>}
                    </dt>
                    <dd className="mt-2 max-w-prose text-tide">{t.summary}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </Reveal>
        ))}

        <Reveal className="mt-8 flex flex-col items-start gap-6 rounded-[26px] bg-sand p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <p className="max-w-[22ch] font-display text-h2">Not sure where to start? Book a consultation.</p>
          <BookButton label="Book a consultation" />
        </Reveal>
      </Container>
    </>
  );
}
