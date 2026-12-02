import type { Metadata } from "next";
import Link from "next/link";
import { BookButton, ButtonLink } from "@/components/Buttons";
import { Container } from "@/components/Container";
import { InquiryForm } from "@/components/InquiryForm";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Visit By the Sea at ${site.address.street}, Annapolis. Call ${site.phone}.`,
};

export default function ContactPage() {
  const { address } = site;
  return (
    <>
      <PageIntro title="Contact">
        <p>Book online any time, or reach us during opening hours.</p>
      </PageIntro>

      <Container className="grid gap-3 pb-24 sm:pb-32 md:grid-cols-2">
        <Reveal className="flex flex-col gap-10 rounded-[26px] bg-foam px-6 py-8 sm:px-10 sm:py-10">
          <section aria-labelledby="visit">
            <h2 id="visit" className="text-h2">
              Visit
            </h2>
            <address className="mt-3 text-lead not-italic">
              {address.street}
              <br />
              {address.city}, {address.region} {address.postalCode}
            </address>
            <a
              href={site.phoneHref}
              className="mt-3 inline-block text-glass-deep underline underline-offset-3 hover:text-harbor"
            >
              {site.phone}
            </a>
          </section>

          <section aria-labelledby="hours">
            <h2 id="hours" className="text-h2">
              Hours
            </h2>
            <dl className="mt-3 space-y-1">
              {site.hours.map((h) => (
                <div key={h.days} className="flex max-w-xs justify-between gap-6">
                  <dt className="text-tide">{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="book">
            <h2 id="book" className="text-h2">
              Book
            </h2>
            <p className="mt-3 text-tide">
              Please arrive 15 minutes early, and give us 24 hours&rsquo; notice to change or
              cancel.{" "}
              <Link href="/policies" className="text-glass-deep underline underline-offset-3 hover:text-harbor">
                Appointment policies
              </Link>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <BookButton />
              <ButtonLink href={site.mapsUrl} external>
                Get directions
              </ButtonLink>
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.08}>
          <InquiryForm />
        </Reveal>
      </Container>
    </>
  );
}
