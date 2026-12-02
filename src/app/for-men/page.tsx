import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookButton } from "@/components/Buttons";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { menPicks, treatmentGroups } from "@/content/site";
import { pebble } from "@/lib/pebbles";

export const metadata: Metadata = {
  title: "Treatments for men",
  description: "Straightforward facials and skin tightening for men in Annapolis.",
};

const all = treatmentGroups.flatMap((g) => g.treatments.map((t) => ({ ...t, group: g })));
const picks = menPicks
  .map((name) => all.find((t) => t.name === name))
  .filter((t) => t !== undefined);

export default function ForMenPage() {
  return (
    <>
      <PageIntro title="For men">
        <p>
          Every treatment on our menu works for men. Tell us what bothers you, whether that
          is shine, razor irritation, or a softer jawline, and we&rsquo;ll keep it simple.
        </p>
      </PageIntro>

      <Container className="grid gap-3 pb-24 sm:pb-32 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <section aria-labelledby="picks" className="rounded-[26px] bg-foam px-6 py-8 sm:px-10 sm:py-10">
            <h2 id="picks" className="text-h2">
              Where most men start
            </h2>
            <dl className="mt-6 divide-y divide-hairline">
              {picks.map((t) => (
                <div key={t.name} className="py-6 last:pb-0">
                  <dt className="flex items-baseline justify-between gap-6">
                    <span className="font-display text-h3">{t.name}</span>
                    <Link
                      href={`/treatments#${t.group.id}`}
                      className="shrink-0 text-small text-glass-deep underline underline-offset-3 hover:text-harbor"
                    >
                      {t.group.name}
                    </Link>
                  </dt>
                  <dd className="mt-2 text-tide">{t.summary}</dd>
                </div>
              ))}
            </dl>
            <BookButton className="mt-10" />
          </section>
        </Reveal>
        <Reveal delay={0.08} className="mx-auto w-full max-w-md self-center">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand" style={{ borderRadius: pebble(2) }}>
            <Image
              src="/images/hero-waves.webp"
              alt="Sea-glass water folding onto pale sand, seen from above"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-bottom"
            />
          </div>
        </Reveal>
      </Container>
    </>
  );
}
