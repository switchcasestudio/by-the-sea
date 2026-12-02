import type { Metadata } from "next";
import Image from "next/image";
import { BookButton } from "@/components/Buttons";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { treatmentGroups } from "@/content/site";
import { pebble } from "@/lib/pebbles";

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

      <Container className="pb-24 sm:pb-32">
        {treatmentGroups.map((group, gi) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-title`}
            className="grid scroll-mt-24 gap-10 border-t border-hairline py-14 sm:py-20 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-5">
              <Reveal className="lg:sticky lg:top-28">
                <h2 id={`${group.id}-title`} className="text-h1">
                  {group.name}
                </h2>
                <p className="mt-3 text-tide">{group.forWhom}</p>
                <div
                  className="relative mt-8 aspect-[4/5] max-w-sm overflow-hidden bg-sand max-lg:max-w-[16rem]"
                  style={{ borderRadius: pebble(gi) }}
                >
                  <Image
                    src={group.image.src}
                    alt={group.image.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 16rem"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
            <dl className="divide-y divide-hairline self-start lg:col-span-7">
              {group.treatments.map((t, ti) => (
                <Reveal key={t.name} delay={Math.min(ti, 3) * 0.04} className="py-7 first:pt-0">
                  <dt className="flex items-baseline justify-between gap-6">
                    <span className="font-display text-h2">{t.name}</span>
                    {t.price && <span className="shrink-0 font-medium">{t.price}</span>}
                  </dt>
                  <dd className="mt-3 max-w-prose text-tide">{t.summary}</dd>
                </Reveal>
              ))}
            </dl>
          </section>
        ))}

        <Reveal className="flex flex-col items-start gap-6 rounded-[26px] bg-sand p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <p className="max-w-[22ch] font-display text-h2">Not sure where to start? Book a consultation.</p>
          <BookButton label="Book a consultation" />
        </Reveal>
      </Container>
    </>
  );
}
