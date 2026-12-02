import type { Metadata } from "next";
import Link from "next/link";
import { BookButton } from "@/components/Buttons";
import { InquiryForm } from "@/components/InquiryForm";
import { PageIntro } from "@/components/PageIntro";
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

      <div className="mx-auto grid max-w-6xl gap-14 px-5 pb-24 pt-6 sm:px-8 md:grid-cols-2 md:gap-16">
        <div className="space-y-10">
          <section aria-labelledby="visit">
            <h2 id="visit" className="text-3xl">Visit</h2>
            <address className="mt-3 text-lg not-italic">
              {address.street}
              <br />
              {address.city}, {address.region} {address.postalCode}
            </address>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-glass-deep underline underline-offset-4"
            >
              Open in Google Maps
            </a>
          </section>

          <section aria-labelledby="hours">
            <h2 id="hours" className="text-3xl">Hours</h2>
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
            <h2 id="book" className="text-3xl">Book</h2>
            <p className="mt-3 text-harbor/80">
              Please arrive 15 minutes early, and give us 24 hours&rsquo;
              notice to change or cancel.{" "}
              <Link href="/policies" className="underline underline-offset-4">
                Appointment policies
              </Link>
            </p>
            <BookButton className="mt-6" />
          </section>
        </div>

        <InquiryForm />
      </div>
    </>
  );
}
