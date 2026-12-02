import Image from "next/image";
import Link from "next/link";
import { BookButton, QuietLink } from "@/components/Buttons";
import { HeroVideo } from "@/components/HeroVideo";
import { Tideline } from "@/components/Tideline";
import { formatPrice, packages, site, treatmentGroups } from "@/content/site";

export default function Home() {
  const lowest = packages[0].price;
  const highest = packages[packages.length - 1].price;

  return (
    <>
      {/* Hero: full-bleed water loop over a still poster, ending on the tide line. */}
      <section className="relative isolate flex min-h-[min(88svh,56rem)] flex-col justify-end overflow-hidden bg-glass-deep">
        <Image
          src="/images/hero-poster.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-20">
          <HeroVideo />
        </div>
        {/* Scrim keeps the headline readable over bright water. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(30_51_70/0.78)_0%,rgb(30_51_70/0.45)_45%,rgb(30_51_70/0.12)_100%)]"
        />

        <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-32 text-foam sm:px-8 sm:pb-14">
          <h1 className="max-w-4xl text-[2.9rem] sm:text-6xl lg:text-[4.9rem]">
            Non-invasive facials and skin tightening on Main Street, Annapolis.
          </h1>
          <p className="mt-7 max-w-xl text-lg text-foam/85">
            Unhurried appointments, careful hands, and a treatment plan
            built around your skin. No surgery, no injectables.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <BookButton tone="light" />
            <QuietLink href="/treatments" tone="light">
              See treatments
            </QuietLink>
          </div>
        </div>
        <Tideline />
      </section>

      {/* Treatments by skin need */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <h2 className="text-4xl sm:text-5xl">Start with what your skin needs</h2>
          <p className="mt-5 text-tide">
            Thirteen treatments in four groups. Not sure which one fits? Book a
            consultation and we&rsquo;ll plan it with you.
          </p>
        </div>

        <ul className="mt-14 divide-y divide-harbor/12 border-y border-harbor/12">
          {treatmentGroups.map((group) => (
            <li key={group.id}>
              <Link
                href={`/treatments#${group.id}`}
                className="group grid gap-2 py-7 sm:grid-cols-[12rem_1fr_auto] sm:items-baseline sm:gap-8"
              >
                <span className="font-display text-3xl transition-colors group-hover:text-glass-deep">
                  {group.name}
                </span>
                <span className="text-tide">
                  {group.forWhom}{" "}
                  <span className="text-harbor/80">
                    {group.treatments.map((t) => t.name).join(", ")}.
                  </span>
                </span>
                <span className="text-sm text-glass-deep underline-offset-4 group-hover:underline">
                  View
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Packages + Affirm */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 md:items-center md:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/serum-drop.webp"
              alt="A drop of facial oil falling from a glass dropper into an open palm"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl sm:text-5xl">Plan a series, pay over time</h2>
            <p className="mt-5 text-harbor/80">
              Our packages bundle a course of treatments at one price, from{" "}
              {formatPrice(lowest)} to {formatPrice(highest)}. Check out with
              Affirm to split the cost into monthly payments.
            </p>
            <QuietLink href="/packages" className="mt-8">
              See packages
            </QuietLink>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-4xl sm:text-5xl">A short walk from the harbor</h2>
          <address className="mt-6 text-lg not-italic">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.region} {site.address.postalCode}
          </address>
          <dl className="mt-6 space-y-1 text-tide">
            {site.hours.map((h) => (
              <div key={h.days} className="flex max-w-xs justify-between gap-6">
                <dt>{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-9 flex flex-wrap gap-3">
            <BookButton />
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-harbor/25 px-6 py-3 text-[0.95rem] font-medium hover:border-harbor"
            >
              Get directions
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto">
          <Image
            src="/images/shoreline.webp"
            alt="Calm water meeting the shore at sunrise"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>
    </>
  );
}
